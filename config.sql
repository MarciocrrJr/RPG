ALTER TABLE campaigns 
ADD COLUMN user_id uuid REFERENCES auth.users(id);

CREATE POLICY "gerenciar proprias campanhas"
ON campanha
FOR ALL
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);