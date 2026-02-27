import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddTagsToPosts1700000000001 implements MigrationInterface {
  name = 'AddTagsToPosts1700000000001';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "tags" (
        "id"         UUID         NOT NULL DEFAULT gen_random_uuid(),
        "name"       VARCHAR(30)  NOT NULL,
        "slug"       VARCHAR(50)  NOT NULL,
        "created_at" TIMESTAMPTZ  NOT NULL DEFAULT now(),
        CONSTRAINT "PK_tags"      PRIMARY KEY ("id"),
        CONSTRAINT "UQ_tags_slug" UNIQUE ("slug")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "post_tags" (
        "post_id" UUID NOT NULL,
        "tag_id"  UUID NOT NULL,
        CONSTRAINT "PK_post_tags" PRIMARY KEY ("post_id", "tag_id"),
        CONSTRAINT "FK_post_tags_post" FOREIGN KEY ("post_id") REFERENCES "posts"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_post_tags_tag"  FOREIGN KEY ("tag_id")  REFERENCES "tags"("id")  ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`CREATE INDEX "IDX_post_tags_post_id" ON "post_tags" ("post_id")`);
    await queryRunner.query(`CREATE INDEX "IDX_post_tags_tag_id"  ON "post_tags" ("tag_id")`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "post_tags"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "tags"`);
  }
}
