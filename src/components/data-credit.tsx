import { pricesFrom } from "@/games/higher-or-lower/game";

/**
 * The credit HM Land Registry requires wherever its data is used. Keep the
 * wording as it is: https://www.gov.uk/government/publications/about-the-uk-house-price-index
 */
export function DataCredit() {
  const year = pricesFrom.slice(-4);
  return (
    <>
      Contains HM Land Registry data © Crown copyright and database right {year}
      . This data is licensed under the{" "}
      <a
        href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/"
        target="_blank"
        rel="noopener"
        className="underline"
      >
        Open Government Licence v3.0
      </a>
      .
    </>
  );
}
