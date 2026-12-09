-- CreateIndex
CREATE INDEX "users_createdAt_id_idx" ON "users"("createdAt", "id");

-- CreateIndex
CREATE INDEX "users_status_createdAt_id_idx" ON "users"("status", "createdAt", "id");

-- CreateIndex
CREATE INDEX "users_deletedAt_createdAt_id_idx" ON "users"("deletedAt", "createdAt", "id");
