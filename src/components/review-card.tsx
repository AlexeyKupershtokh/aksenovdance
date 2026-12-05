import { useId, useState } from "react";
import type { ParticipantReview } from "../data";
import { AppButton } from "./ui/app-button";
import { AppText } from "./ui/typography";

export function ReviewCard({ review }: { review: ParticipantReview }) {
	const quoteId = useId();
	const [expanded, setExpanded] = useState(false);
	const canExpand = review.paragraphs.length > 1;
	const collapsed = canExpand && !expanded;
	const paragraphs = collapsed
		? review.paragraphs.slice(0, 1)
		: review.paragraphs;

	return (
		<figure className="review-card">
			<blockquote id={quoteId}>
				{paragraphs.map((paragraph, index) => (
					<AppText
						key={paragraph}
						className={collapsed ? "review-excerpt" : undefined}
					>
						{index === 0 && "«"}
						{paragraph}
						{!collapsed && index === paragraphs.length - 1 && "»"}
					</AppText>
				))}
			</blockquote>
			<figcaption>
				<AppText kind="label">{review.author}</AppText>
				{canExpand && (
					<AppButton
						intent="quiet"
						type="button"
						aria-controls={quoteId}
						aria-expanded={expanded}
						onClick={() => setExpanded(!expanded)}
					>
						{expanded ? "Свернуть" : "Читать полностью"}
					</AppButton>
				)}
			</figcaption>
		</figure>
	);
}
