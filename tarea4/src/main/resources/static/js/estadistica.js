
async function getFotoData() {
    try {
        const response = await fetch('/api/foto');
        if (!response.ok) {
            throw new Error('Error al obtener los datos de la foto');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

async function generarGrafico() {
    document.getElementById('container').innerHTML = ''; // Limpiar el contenedor antes de generar el gráfico
    const fotoData = await getFotoData();
    Highcharts.chart('container', {
        chart: {
            type: 'pie'
        },

        title: {
            text: 'Fotos'
        },

        palette: {
            light: {
                colors: ['#014CE5', '#A5AFB6', '#D6DBDE', '#E8EEF1', '#F5FCFF']
            },
            dark: {
                colors: ['#216AFF', '#AABAC4', '#929FA7', '#818C93', '#697278']
            }
        },

        tooltip: {
            pointFormat: '<b>{point.name}</b>: {point.percentage:.1f}% ({point.y} fotos)'
        },

        series: [
            {
                name: 'Fotos',
                // We can show multiple data labels per point
                dataLabels: [
                    {
                        format: '{point.name}',
                        connectorColor: 'var(--highcharts-neutral-color-80, #333)'
                    },
                    {
                        format: '{point.percentage:.0f}%',
                        distance: -30, // Placing the label inside
                        style: {
                            fontSize: '0.9em',
                            textOutline: 'none'
                        }
                    }
                ],
                data: [
                    ["Activas", fotoData.validas],
                    ["Eliminadas", fotoData.eliminadas],
                ]
            }
        ]
    });
}

document.addEventListener("DOMContentLoaded", () => {
    generarGrafico();
});