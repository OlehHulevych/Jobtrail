CREATE TABLE cv_reviews
(
    id         UUID NOT NULL,
    created_at TIMESTAMP(6) WITHOUT TIME ZONE,
    updated_at TIMESTAMP(6) WITHOUT TIME ZONE,
    cv_id      UUID NOT NULL,
    summary    TEXT,
    skills     JSONB,
    experience JSONB,
    strengths  JSONB,
    gaps       JSONB,
    CONSTRAINT pk_cv_reviews PRIMARY KEY (id),
    CONSTRAINT uc_cv_reviews_cv UNIQUE (cv_id),
    CONSTRAINT fk_cv_reviews_on_cv_document FOREIGN KEY (cv_id)
        REFERENCES cv_documents (id) ON DELETE CASCADE
);
