# Use the official Maven image as the base image
FROM maven:3.8.7-openjdk-18 AS build

COPY settings.xml /root/.m2/settings.xml

# Set the working directory
WORKDIR /app

# Copy the pom.xml and any other necessary configuration files
COPY ./pom.xml /app
COPY ./src /app/src

# Build the application
RUN mvn clean package -Dmaven.test.skip=true

# Create a new image for running the application
FROM openjdk:17-jdk

# Set the working directory
WORKDIR /app

# Copy the built JAR file from the previous stage
COPY --from=build /app/target/*.jar app.jar
COPY src/main/resources/keystore.p12 /app/keystore.p12

# Expose the port on which the Spring Boot application will run
EXPOSE 8443

# Command to run the application
CMD ["java", "-jar", "app.jar"]