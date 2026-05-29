import { useLocalSearchParams } from "expo-router";
import { ScreenHeader, ScreenScroll } from "@/components/screen";
import { TransactionForm } from "@/components/transaction-form";

export default function EditTransactionScreen() {
  const params = useLocalSearchParams<{ id?: string }>();

  return (
    <ScreenScroll>
      <ScreenHeader
        title="Editar transação"
        subtitle="Ajuste valor, categoria, data ou descrição mantendo o histórico organizado."
        badge="Revisão"
      />
      <TransactionForm transactionId={params.id} />
    </ScreenScroll>
  );
}
