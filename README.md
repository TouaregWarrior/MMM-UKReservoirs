# MMM-UKReservoirs

A [MagicMirror²](https://magicmirror.builders/) module by TouaregWarrior showing how full selected UK reservoirs are and how they compare with last year.

## Example

![MMM-UKReservoirs default display](MMM-UKReservoirs.png)

The seven default rows use supplier reports retrieved on 16 December 2026. Yorkshire reports by month. The other rows show the day and month.

## Features

- Choose and order 15 sites, groups and regional totals.
- Compare storage with the equivalent period last year where available.
- Keep the last successful readings in memory if a provider goes offline.

## Requirements

MagicMirror² running on Node.js 20 or later with internet access. No API keys or additional packages are required.

## Installation

### Using Git

Once the repository is published, run

```bash
cd ~/MagicMirror/modules
git clone https://github.com/TouaregWarrior/MMM-UKReservoirs.git
```

### Using a ZIP file

Extract the supplied ZIP into `~/MagicMirror/modules`. Check that the main file is at `~/MagicMirror/modules/MMM-UKReservoirs/MMM-UKReservoirs.js`.

## Configuration

### Minimal configuration

Add the module object to the existing modules array in `config/config.js`.

```js
{
  module: "MMM-UKReservoirs",
  position: "top_right",
  header: "UK Reservoirs",
  config: {}
},

```

### Full configuration example

```js
{
  module: "MMM-UKReservoirs",
  position: "top_right",
  header: "UK Reservoirs",
  config: {
    width: "450px",
    updateInterval: 21600000,
    useColour: true,
    showBars: true,
    locations: [
      "Yorkshire", "North West", "South West", "Pennine Sources",
      "Dee & Vyrnwy", "Roadford", "Colliford"
    ]
  }
},
```

### Apply your changes

Save the file and restart MagicMirror². If PM2 manages it under the name MagicMirror, run `pm2 restart MagicMirror`.

## Configuration Options

| Option | Default | Description |
| --- | --- | --- |
| position | Required | MagicMirror² region outside config. |
| header | UK Reservoirs | Title outside config. Include this field to ensure MagicMirror² creates the header. |
| width | "450px" | CSS width, limited by the region. |
| updateInterval | 21600000 | Milliseconds between checks. Six hours by default, minimum 900000. |
| useColour | true | Red below 40%, amber from 40% to below 60%, blue from 60%. These are display choices only. |
| showBars | true | Show a thin bar proportional to storage. |
| locations | Seven names in the full example | Array of exact names in display order. |

## Data Sources

- [Yorkshire Water](https://www.yorkshirewater.com/about-us/what-we-do/open-data/watsit-report/) supplies Yorkshire. The monthly summary gives the current figure and the historical table gives rounded percentages for the same month last year.
- [United Utilities](https://www.unitedutilities.com/help-and-support/your-water-supply/your-reservoirs/reservoir-levels/) publishes weekly figures for North West, Carlisle, Haweswater & Thirlmere, Pennine Sources and Dee & Vyrnwy.
- [South West Water](https://www.southwestwater.co.uk/environment/water-resources/reservoir-levels) publishes South West, Roadford, Colliford, Wimbleball, Stithians, Burrator, Tottiford, Drift and Venford. Only the regional total includes last year's figure.

Report dates come from each supplier. A dash means no comparison was published. Regional totals overlap with individual sites. Coverage is limited to these suppliers and excludes Scotland and Northern Ireland.

## Notifications

No public notifications. UKR_GET and UKR_DATA are internal socket messages.

## Updating

### Using Git

```bash
cd ~/MagicMirror/modules/MMM-UKReservoirs
git pull
```

### Using a ZIP file

Replace the module folder with the extracted version. After either method, [restart MagicMirror²](#apply-your-changes).

## Troubleshooting

An asterisk marks a cached reading after a failed refresh. Restarting clears the cache. For unavailable rows, check the exact location name and open the supplier page. Changes to the page layout can interrupt collection. Check the server log for MMM-UKReservoirs and the affected URL.

## Development

Run `npm test` in the module directory to check all three parsers against offline examples including missing and invalid readings.
## Support

If you find this module useful, please consider buying me a coffee to support its continued development.

All my MagicMirror modules are developed and maintained in my spare time.

[![Buy Me a Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://buymeacoffee.com/touaregwarrior)

## License

Released under the [MIT License](LICENSE).


## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the changes in each release.
