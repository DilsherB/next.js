"use server";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import postgres from "postgres";
const sql = postgres(process.env.POSTGRES_URL!, { ssl: "require" });
const formSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  amount: z.number(),
  status: z.string(),
  date: z.string(),
});
const CreateInvoice = formSchema.omit({ id: true, date: true });

export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get("customerId"), // here names at the attribute are used to get the data
    amount: Number(formData.get("amount")), // here names at the attribute are used to get the data
    status: formData.get("status"), // here names at the attribute are used to get the data
  });
  const amountInCents = amount * 100; // Convert amount to cents
  const date = new Date().toISOString().split("T")[0];
  await sql`
    INSERT INTO invoices (customer_id, amount, status, date) 
    VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
  `;
  revalidatePath("/dashboard/invoices");
  redirect("/dashboard/invoices");
}
