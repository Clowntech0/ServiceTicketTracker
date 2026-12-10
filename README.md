# Service Ticket Tracker

Service Ticket Tracker. This is a demo web app for a PC repair shop.

## Features

- **New Ticket:** A customer fills in a service request form.
- **Check Status:** A customer finds a ticket and reads its status.
- **Technician:** A technician sees the list of all tickets.
- **Reset demo:** Puts the sample tickets back.

The app keeps ticket data in the browser (`localStorage`). It does not use a database.

## Requirements

- Java 17
- Maven
- A Jakarta EE 11 server (for example, GlassFish or Payara)

## Build and run

1. Build the WAR file:

   ```powershell
   mvn clean package
   ```

2. Deploy `target/SprintADemo-1.0-SNAPSHOT.war` to the server.
3. Open `http://localhost:8080/SprintADemo/` in a browser.

## Files

- `src/main/webapp/index.html`: page layout
- `src/main/webapp/app.js`: app logic
- `src/main/webapp/data.js`: sample tickets and technicians
- `src/main/webapp/styles.css`: styles
