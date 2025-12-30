import * as motion from "motion/react-client";
import Navbar from "./Navbar";
import Footer from "./Footer";

type Props = { children: React.ReactNode };

export default function Layout({ children }: Props) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 to-slate-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Navbar />
      </motion.div>

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
}
