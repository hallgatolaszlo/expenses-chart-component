import styles from "@/app/ui/expenses-chart/balance-card.module.css";
import Image from "next/image";

export default function BalanceCard() {
	return (
		<div className={`${styles["balance-card"]}`}>
			<div>
				<h2 className={`${styles["balance-title"]}`}>{"My balance"}</h2>
				<p className={`${styles["balance-amount"]}`}>{"$921.48"}</p>
			</div>
			<Image width={72} height={48} src="/logo.svg" alt="Logo" />
		</div>
	);
}
