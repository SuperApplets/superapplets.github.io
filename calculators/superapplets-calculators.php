<?php
/**
 * Plugin Name: Agency Calculators by SuperApplets
 * Description: Add ten local campaign calculators with the sa_calculator shortcode.
 * Version: 1.0.0
 * Requires at least: 6.3
 * Requires PHP: 7.4
 * Author: SuperApplets
 * License: GPL-2.0-or-later
 */
defined( 'ABSPATH' ) || exit;

function superapplets_marketing_calculator( $atts = array() ) {
    $options = shortcode_atts( array( 'tool' => 'roas', 'currency' => 'USD' ), $atts, 'sa_calculator' );
    $allowed = array( 'ctr', 'cpc', 'cpa', 'cpm', 'roas', 'conversion', 'aov', 'pacing', 'breakeven', 'budget' );
    if ( ! in_array( $options['tool'], $allowed, true ) ) {
        return esc_html__( 'Unknown calculator type.', 'superapplets-calculators' );
    }
    $currency = strtoupper( $options['currency'] );
    if ( ! preg_match( '/^[A-Z]{3}$/D', $currency ) ) {
        $currency = 'USD';
    }
    wp_enqueue_script( 'superapplets-marketing-calculators', plugins_url( 'calculators.js', __FILE__ ), array(), '1.0.0', true );
    return sprintf( '<sa-calculator tool="%s" currency="%s">%s</sa-calculator>', esc_attr( $options['tool'] ), esc_attr( $currency ), esc_html__( 'Enable JavaScript to use this calculator.', 'superapplets-calculators' ) );
}
add_shortcode( 'sa_calculator', 'superapplets_marketing_calculator' );
