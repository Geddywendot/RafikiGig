export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 gap-6 md:flex-row md:items-start md:p-12">
      <div className="flex flex-col items-center text-center gap-4 max-w-sm">
        <h1 className="text-4xl font-bold tracking-tight text-primary">
          RafikiGig
        </h1>
        <p className="text-lg text-muted-foreground">
          Your Trust Ledger for the African Gig Economy.
        </p>
        
        <div className="flex flex-col gap-3 w-full mt-4">
          <button className="bg-black text-white px-6 py-3 rounded-xl font-medium w-full active:scale-95 transition-transform">
            Login
          </button>
          <button className="bg-transparent border border-gray-300 text-black px-6 py-3 rounded-xl font-medium w-full active:scale-95 transition-transform">
            Register via USSD
          </button>
        </div>
      </div>
    </main>
  );
}
