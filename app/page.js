// import ClientDemo from "@/components/ClientDemo";
import DataFetchingDemo from "@/components/DataFetchingDemo";
import ErrorBoundary from "@/components/ErrorBoundary";
import ServerActionsDemo from "@/components/ServerActionsDemo";
import UsePromiseDemo from "@/components/UsePromisesDemo";
import { Suspense } from "react";
// import RSCDemo from "@/components/RSCDemo";

// import fs from 'node:fs/promises';

export default async function Home() {
  // const data = await fs.readFile('dummy-db.json', 'utf-8');
  // const users = JSON.parse(data);
  return (
    <main>
      {/* <ClientDemo>

      <RSCDemo />

      </ClientDemo> */}
      {/* <DataFetchingDemo /> */}
      {/* <ServerActionsDemo /> */}
      <ErrorBoundary fallback={<p>Something went wrong!</p>}>
        <Suspense fallback="Loading...">
          <UsePromiseDemo />
        </Suspense>
      </ErrorBoundary>
    </main>
  );
}
