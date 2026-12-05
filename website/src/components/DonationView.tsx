import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { useTranslation } from "react-i18next";

import { SelectButton } from "./SelectButton";
import {
  convertNumberToPersian,
  formatNumber,
  useWindowSize,
} from "../lib/utils";
import { Donation } from "../types";
import { DonationList } from "./DonationList";
import { BASE_PATH } from "../lib/constants";

export const DonationView = () => {
  const { t, i18n } = useTranslation(undefined, { keyPrefix: "donation" });
  const [donations, setDonations] = useState<Donation[]>([]);
  const [sortBy, setSortBy] = useState<"amount" | "date">("amount");
  useWindowSize();
  const totalAmount = donations.reduce((pv, cv) => pv + cv.amount, 0);
  const sortedDonations =
    sortBy === "amount"
      ? donations.sort((a, b) => (a.amount < b.amount ? 1 : -1))
      : donations.sort((a, b) => (a.date > b.date ? 1 : -1));

  useEffect(() => {
    const fetchDonations = async () => {
      const response = await fetch(`${BASE_PATH}/donations.json`);
      setDonations(await response.json());
    };
    fetchDonations();
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        textAlign: "center",
        fontSize: "0.8rem",
        width: "100%",
      }}
    >
      <p style={{ marginTop: 0 }}>
        <Button
          component="a"
          href="https://instagram.com/isak.khans"
          target="_blank"
          rel="noopener noreferrer"
          variant="outlined"
          size="large"
          sx={{
            mt: 1,
            backgroundColor: "#fff",
            borderColor: "#000",
            color: "#000",
            "&:hover": {
              backgroundColor: "#f5f5f5",
              borderColor: "#000",
            },
          }}
          startIcon={
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="url(#instagram-gradient)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fced77" />
                  <stop offset="30%" stopColor="#f58529" />
                  <stop offset="60%" stopColor="#dd2a7b" />
                  <stop offset="85%" stopColor="#8134af" />
                  <stop offset="100%" stopColor="#515bd4" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          }
        >
          <svg
            height="18"
            viewBox="0 0 148.35786 32.804337"
            fill="currentColor"
            version="1.1"
            style={{ display: "block", flexShrink: 0, color: "#000000" }}
            aria-label="Instagram"
            role="img"
          >
            <g transform="translate(-31.473932,-131.96664)">
              <path d="m 35.129522,131.96664 -3.65559,0.82734 v 23.26938 h 3.65559 z m 42.220162,1.48673 -0.08992,0.0191 -3.353283,0.73639 v 4.34754 H 70.2912 v 3.18585 h 3.615284 v 10.20093 c 0,1.8283 0.747268,2.85901 1.593701,3.51193 0.815478,0.62904 1.717347,0.92966 3.177584,0.92966 1.48629,0 2.462432,-0.27594 3.068546,-0.55501 0.606115,-0.27907 0.849561,-0.56999 0.849561,-0.56999 l 0.03101,-0.0372 -1.296562,-2.61121 -0.0708,0.0393 c -0.39779,0.22967 -0.9684,0.40278 -1.536857,0.45475 -0.568455,0.052 -1.133376,-0.0181 -1.519287,-0.25166 -0.320514,-0.19394 -0.530465,-0.49019 -0.664559,-0.90434 -0.134093,-0.41415 -0.189136,-0.94557 -0.189136,-1.5937 v -8.61343 h 4.146517 v -3.18585 h -4.146517 z" />
            </g>
          </svg>
        </Button>
      </p>
      <Box
        sx={{
          display: "flex",
          columnGap: 3,
          rowGap: 1,
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          {t("donations_from")}: {" "}
          {i18n.language === "fa" &&
            `${convertNumberToPersian(formatNumber(totalAmount, "٬"))} ${t("toman")}`}
          {i18n.language !== "fa" && (
            <span style={{ direction: "ltr", margin: "0 5px" }}>
              {`${formatNumber(totalAmount, ",")} ${t("toman")} = ${Math.ceil(
                totalAmount / 26000,
              )} USD`}
            </span>
          )}
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
          }}
        >
          {t("order_by")}:
          <SelectButton
            color="inherit"
            variant="text"
            onClick={() => setSortBy("date")}
            selected={sortBy === "date"}
            size="small"
            sx={{ fontSize: "0.8rem", minWidth: "unset" }}
          >
            {t("date")}
          </SelectButton>
          <SelectButton
            color="inherit"
            variant="text"
            onClick={() => setSortBy("amount")}
            selected={sortBy === "amount"}
            size="small"
            sx={{ fontSize: "0.8rem", minWidth: "unset" }}
          >
            {t("amount")}
          </SelectButton>
        </Box>
      </Box>
      {donations.length === 0 && "Fetching donation data..."}
      {donations.length > 0 && <DonationList donations={sortedDonations} />}
      <Box mt={1}>
        <a
          href="https://github.com/rastikerdar/vazirmatn/blob/gh-pages/donations.json"
          target="_blank"
          rel="noreferrer"
        >
          {t("list_source")}
        </a>
      </Box>
    </Box>
  );
};
