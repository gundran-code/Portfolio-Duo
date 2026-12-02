FROM php:8.3-apache

RUN apt-get update \
    && apt-get install -y git unzip curl libpq-dev libsqlite3-dev nodejs npm \
    && docker-php-ext-install pdo_mysql pdo_pgsql pgsql \
    && a2enmod rewrite \
    && curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /var/www/html

COPY . .

COPY apache-vhost.conf /etc/apache2/sites-enabled/000-default.conf

RUN composer install --no-dev --optimize-autoloader --no-interaction \
    && npm ci \
    && npm run build \
    && rm -rf node_modules \
    && php artisan storage:link || true \
    && chown -R www-data:www-data storage bootstrap/cache

ENV APP_ENV=production
ENV APP_DEBUG=false
ENV LOG_CHANNEL=stderr

EXPOSE 80

CMD ["sh", "-c", "php artisan migrate --force --no-interaction && apache2-foreground"]
