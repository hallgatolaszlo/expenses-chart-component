import styles from "@/app/page.module.css";
import BalanceCard from "@/app/ui/expenses-chart/balance-card";
import SpendingCard from "@/app/ui/expenses-chart/spending-card";

export default function Home() {
	return (
		<div className={styles.page}>
			<main className={styles.main}>
				<BalanceCard />
				<SpendingCard />
			</main>
		</div>
	);
}
