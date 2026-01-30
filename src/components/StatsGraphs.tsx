import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const dataAgents = [
  { name: "Jan", agents: 4 },
  { name: "Feb", agents: 7 },
  { name: "Mar", agents: 12 },
  { name: "Apr", agents: 18 },
  { name: "May", agents: 26 },
  { name: "Jun", agents: 45 },
];

const dataUptime = [
  { name: "Mon", uptime: 98 },
  { name: "Tue", uptime: 99 },
  { name: "Wed", uptime: 100 },
  { name: "Thu", uptime: 99 },
  { name: "Fri", uptime: 100 },
  { name: "Sat", uptime: 100 },
  { name: "Sun", uptime: 100 },
];

const dataSupport = [
  { name: "Wk1", tickets: 120 },
  { name: "Wk2", tickets: 135 },
  { name: "Wk3", tickets: 110 },
  { name: "Wk4", tickets: 95 }, // Decreasing tickets or increasing resolution? Let's go for increasing resolution rate
];

const dataSupportResolution = [
  { name: "Wk1", rate: 85 },
  { name: "Wk2", rate: 88 },
  { name: "Wk3", rate: 92 },
  { name: "Wk4", rate: 96 },
];

export const AgentsGraph = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <h3 className="text-lg font-semibold mb-2 text-foreground">Happy Customers</h3>
      <div className="text-5xl font-extrabold text-foreground leading-none mb-3">10+</div>
      <div className="w-full h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dataAgents}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
            <XAxis dataKey="name" hide />
            <Tooltip 
              contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
              cursor={{ fill: 'hsl(var(--muted)/0.2)' }}
            />
            <Bar dataKey="agents" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} animationDuration={1500} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm text-muted-foreground mt-2">Customer Satisfaction</p>
    </div>
  );
};

export const UptimeGraph = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <h3 className="text-lg font-semibold mb-2 text-foreground">Uptime Guarantee</h3>
      <div className="text-5xl font-extrabold text-foreground leading-none mb-3">91.9%</div>
      <div className="w-full h-40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={dataUptime}>
            <defs>
              <linearGradient id="colorUptime" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
            <XAxis dataKey="name" hide />
            <Tooltip 
              contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
            />
            <Area type="monotone" dataKey="uptime" stroke="hsl(var(--secondary))" fillOpacity={1} fill="url(#colorUptime)" animationDuration={1500} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm text-muted-foreground mt-2">Reliability</p>
    </div>
  );
};

export const SupportGraph = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <h3 className="text-lg font-semibold mb-2 text-foreground">Tasks Automated</h3>
      <div className="text-5xl font-extrabold text-foreground leading-none mb-3">20+</div>
      <div className="w-full h-40">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={dataSupportResolution}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
            <XAxis dataKey="name" hide />
            <Tooltip 
              contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
            />
            <Line type="monotone" dataKey="rate" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ fill: 'hsl(var(--primary))' }} animationDuration={1500} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm text-muted-foreground mt-2">Automation Performance</p>
    </div>
  );
};
