-- DropIndex
DROP INDEX "User_password_key";

-- CreateTable
CREATE TABLE "Team_nowa" (
    "id" SERIAL NOT NULL,
    "nama_team" TEXT NOT NULL,
    "email_team" TEXT NOT NULL,
    "foto_team" TEXT,
    "sosial_media" TEXT NOT NULL,
    "id_user" INTEGER NOT NULL,

    CONSTRAINT "Team_nowa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "portofolio" (
    "id" SERIAL NOT NULL,
    "nama_portofolio" TEXT NOT NULL,
    "link_portofolio" TEXT NOT NULL,
    "image_deskripsi" TEXT,
    "deskripsi" TEXT NOT NULL,
    "id_user" INTEGER NOT NULL,

    CONSTRAINT "portofolio_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Team_nowa_email_team_key" ON "Team_nowa"("email_team");

-- CreateIndex
CREATE UNIQUE INDEX "Team_nowa_id_user_key" ON "Team_nowa"("id_user");

-- CreateIndex
CREATE UNIQUE INDEX "portofolio_link_portofolio_key" ON "portofolio"("link_portofolio");

-- CreateIndex
CREATE UNIQUE INDEX "portofolio_id_user_key" ON "portofolio"("id_user");

-- AddForeignKey
ALTER TABLE "Team_nowa" ADD CONSTRAINT "Team_nowa_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "portofolio" ADD CONSTRAINT "portofolio_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
