package com.huleych.jobtrail.insights.domain.entity;

import com.huleych.jobtrail.insights.domain.valueObjects.ExperienceHighlight;
import com.huleych.jobtrail.tracking.domain.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.util.List;
import java.util.UUID;

@Entity
@Getter
@Table(name = "cv_reviews")
public class CvReview extends BaseEntity {
    @Column(name = "cv_id", nullable = false, unique = true)
    private UUID cvId;
    @Column(columnDefinition = "text")
    private String summary;
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private List<String> skills;
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private List<ExperienceHighlight> experience;
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private List<String> strengths;
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private List<String> gaps;

    protected CvReview() {

    }

    public CvReview(UUID cvId, String summary, List<String> skills, List<ExperienceHighlight> experience,
                    List<String> strengths, List<String> gaps) {
        if (cvId == null) throw new IllegalArgumentException("Cv id is required");
        this.cvId = cvId;
        assign(summary, skills, experience, strengths, gaps);
    }

    public void replaceWith(String summary, List<String> skills, List<ExperienceHighlight> experience,
                            List<String> strengths, List<String> gaps) {
        assign(summary, skills, experience, strengths, gaps);
    }

    private void assign(String summary, List<String> skills, List<ExperienceHighlight> experience,
                        List<String> strengths, List<String> gaps) {
        this.summary = summary;
        this.skills = skills == null ? List.of() : List.copyOf(skills);
        this.experience = experience == null ? List.of() : List.copyOf(experience);
        this.strengths = strengths == null ? List.of() : List.copyOf(strengths);
        this.gaps = gaps == null ? List.of() : List.copyOf(gaps);
    }
}
