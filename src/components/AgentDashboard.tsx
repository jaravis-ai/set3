import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { motion } from 'framer-motion';

const AgentDashboard: React.FC = () => {
  const [agents, setAgents] = useState({
    Categorizer: true,
    'Report Generator': true,
    Analyzer: true,
    Compliance: true,
    'Risk Evaluator': true,
  });

  const [output, setOutput] = useState<string[]>([]);
  const [executing, setExecuting] = useState(false);

  const toggleAgent = (agent: string) => {
    setAgents(prev => ({ ...prev, [agent]: !prev[agent] }));
  };

  const executeAgents = () => {
    setExecuting(true);
    setOutput(['Starting execution...']);
    setTimeout(() => {
      setOutput(prev => [...prev, 'Agents executed successfully.']);
      setExecuting(false);
    }, 2000);
  };

  const continueToNext = () => {
    setOutput(prev => [...prev, 'Continuing to the next step...']);
  };

  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
      <Card className="w-full mb-6 shadow-lg">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Manage Agent Execution</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {Object.keys(agents).map(agent => (
              <label key={agent} className="flex items-center space-x-2 text-gray-700">
                <Checkbox checked={agents[agent]} onCheckedChange={() => toggleAgent(agent)} />
                <span>{agent}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-4">
            <Button onClick={executeAgents} disabled={executing} className="bg-blue-600 hover:bg-blue-700 text-white">
              {executing ? 'Executing...' : 'Execute Agents'}
            </Button>
            <Button variant="outline" onClick={continueToNext} className="border-blue-600 text-blue-600 hover:bg-blue-100">
              Continue
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="w-full shadow-md">
        <CardContent className="p-4 bg-black text-green-400 font-mono text-sm h-64 overflow-y-auto">
          {output.map((line, index) => (
            <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {line}
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default AgentDashboard;
