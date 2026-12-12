ALTER TABLE "Ilan"
ADD COLUMN IF NOT EXISTS "submissionId" TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS "Ilan_submissionId_key" ON "Ilan"("submissionId");