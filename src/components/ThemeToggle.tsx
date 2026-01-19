import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Switch } from "@/components/ui/switch";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  return (
    <motion.div 
      className="flex items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
    >
      <Switch
        checked={theme === "dark"}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        className="data-[state=checked]:bg-foreground data-[state=unchecked]:bg-muted"
      >
        {theme === "dark" && (
            <Moon className="w-4 h-4 text-muted-foreground text-orange-500" />
        )}
        {theme === "light" && (
            <Sun className="w-4 h-4 text-muted-foreground text-orange-500" />
        )}

      </Switch>
    </motion.div>
  );
};

export default ThemeToggle;
