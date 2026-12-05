import { extraPrices, groupPackages, groupPricePeriods, rubles } from "../data";
import { AppHeading, AppText } from "./ui/typography";

export function CampPricing() {
	return (
		<div className="camp-pricing">
			<AppHeading level={3} kind="card">
				Пакеты групповых занятий
			</AppHeading>
			<AppText kind="compact" tone="muted">
				Цена на одного участника. В оба пакета входят прочие групповые занятия.
			</AppText>
			{groupPackages.map(({ name, prices }) => (
				<table key={name} className="group-price-table">
					<AppText component="caption" kind="label">
						{name}
					</AppText>
					<thead>
						<tr>
							<th scope="col">Стоимость</th>
							<th scope="col">Все дни</th>
							<th scope="col">2 дня</th>
							<th scope="col">1 день</th>
						</tr>
					</thead>
					<tbody>
						{prices.map(([allDays, twoDays, oneDay], index) => (
							<tr key={groupPricePeriods[index]}>
								<th scope="row">{groupPricePeriods[index]}</th>
								<td>{rubles(allDays)}</td>
								<td>{rubles(twoDays)}</td>
								<td>{rubles(oneDay)}</td>
							</tr>
						))}
					</tbody>
				</table>
			))}
			<AppText kind="compact" tone="muted">
				Арендный платёж — 300 ₽ в день. Оплачивается отдельно наличными на
				сборах.
			</AppText>
			<details className="extra-prices">
				<AppText component="summary" kind="label">
					Отдельные занятия, питание и аккредитация
				</AppText>
				{extraPrices.map(({ title, items }) => (
					<div key={title}>
						<AppHeading level={4} kind="card">
							{title}
						</AppHeading>
						<dl>
							{items.map(([label, price]) => (
								<div key={label}>
									<AppText component="dt" kind="compact">
										{label}
									</AppText>
									<AppText component="dd" kind="label">
										{rubles(price)}
									</AppText>
								</div>
							))}
						</dl>
					</div>
				))}
			</details>
		</div>
	);
}
