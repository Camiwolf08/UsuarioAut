function ChartCard({ title, type }) {
  try {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);

    React.useEffect(() => {
      if (chartRef.current) {
        const ctx = chartRef.current.getContext('2d');
        
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }

        const data = {
          bar: {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
            datasets: [{
              label: 'Ventas',
              data: [12, 19, 3, 5, 2, 3],
              backgroundColor: 'rgba(16, 185, 129, 0.5)',
              borderColor: 'rgba(16, 185, 129, 1)',
              borderWidth: 2
            }]
          },
          line: {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
            datasets: [{
              label: 'Usuarios',
              data: [65, 59, 80, 81, 56, 55],
              borderColor: 'rgba(16, 185, 129, 1)',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              tension: 0.4
            }]
          },
          doughnut: {
            labels: ['Categoría A', 'Categoría B', 'Categoría C'],
            datasets: [{
              data: [300, 50, 100],
              backgroundColor: ['#10b981', '#059669', '#d1fae5']
            }]
          }
        };

        chartInstance.current = new ChartJS(ctx, {
          type: type,
          data: data[type] || data.line,
          options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
              legend: {
                display: type === 'doughnut',
                position: 'bottom'
              }
            }
          }
        });
      }

      return () => {
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }
      };
    }, [type]);

    return (
      <div className="card" data-name="chart-card" data-file="components/ChartCard.js">
        <h3 className="text-lg font-semibold text-[var(--text-dark)] mb-4">{title}</h3>
        <canvas ref={chartRef}></canvas>
      </div>
    );
  } catch (error) {
    console.error('ChartCard component error:', error);
    return null;
  }
}
