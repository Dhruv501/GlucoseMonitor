import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { localStorage } from "@/lib/localStorage";
import Welcome from "@/pages/Welcome";
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import AddEntry from "@/pages/AddEntry";
import Reports from "@/pages/Reports";
import Education from "@/pages/Education";
import Menu from "@/pages/Menu";
import History from "@/pages/History";
import Notes from "@/pages/Notes";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const isLoggedIn = localStorage.isLoggedIn();
  return isLoggedIn ? <Component /> : <Redirect to="/" />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Welcome} />
      <Route path="/register" component={Register} />
      <Route path="/dashboard">
        {() => <ProtectedRoute component={Dashboard} />}
      </Route>
      <Route path="/add">
        {() => <ProtectedRoute component={AddEntry} />}
      </Route>
      <Route path="/reports">
        {() => <ProtectedRoute component={Reports} />}
      </Route>
      <Route path="/education">
        {() => <ProtectedRoute component={Education} />}
      </Route>
      <Route path="/menu">
        {() => <ProtectedRoute component={Menu} />}
      </Route>
      <Route path="/history">
        {() => <ProtectedRoute component={History} />}
      </Route>
      <Route path="/notes">
        {() => <ProtectedRoute component={Notes} />}
      </Route>
      <Route path="/:rest*">
        {() => {
          const isLoggedIn = localStorage.isLoggedIn();
          return <Redirect to={isLoggedIn ? "/dashboard" : "/"} />;
        }}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
