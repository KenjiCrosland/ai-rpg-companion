<?php
/**
 * Genesis Custom RPG Companion Template.
 *
 * A template to force full-width layout, remove breadcrumbs, and remove the page title.
 *
 * Template Name: RPG Companion Stat Block Maker
 *
 * @package Genesis Custom RPG Companion Stat Block Maker
 * @author  Your Name
 * @license GPL-2.0-or-later
 * @link    https://your-link.com/
 */

// Removes the entry header markup and page title.
remove_action( 'genesis_header', 'genesis_header_markup_open', 5 );
remove_action( 'genesis_header', 'genesis_do_header' );
remove_action( 'genesis_header', 'genesis_header_markup_close', 15 );
remove_action( 'genesis_entry_header', 'genesis_entry_header_markup_open', 5 );
remove_action( 'genesis_entry_header', 'genesis_entry_header_markup_close', 15 );
remove_action( 'genesis_entry_header', 'genesis_do_post_title' );
//* Remove navigation
remove_theme_support( 'genesis-menus' );

//* Remove breadcrumbs
remove_action( 'genesis_before_loop', 'genesis_do_breadcrumbs' );

//* Remove site footer widgets
remove_theme_support( 'genesis-footer-widgets' );

//* Remove the default footer content but KEEP the .site-footer wrapper —
//* the custom rpg_statblock_footer renders inside it and the shared chrome
//* styles target .site-footer for the parchment background and centering.
remove_action( 'genesis_footer', 'genesis_do_footer' );

// Forces full width content layout.
add_filter( 'genesis_site_layout', '__genesis_return_full_width_content' );

// Removes the breadcrumbs.
remove_action( 'genesis_before_loop', 'genesis_do_breadcrumbs');

// Enqueue Vue app assets.
function vue_app_enqueue_assets() {
    rpg_companion_enqueue_entry( 'statblock-maker' );

    wp_register_style( 'rpg-companion-overrides', false );
    wp_enqueue_style( 'rpg-companion-overrides' );
    wp_add_inline_style( 'rpg-companion-overrides', '
            main.content {
                max-width: 940px;
                width: auto;
            }
            .site-container .site-inner {
                max-width: none;
                padding: 0;
            }
            /* Kill Genesis wrapper bottom spacing that causes footer gap
               (the site footer is visible again now that the WP template owns
               the footer instead of the in-app one). */
            .site-inner,
            .content-sidebar-wrap,
            .content,
            .entry,
            .entry-content {
                margin-bottom: 0 !important;
                padding-bottom: 0 !important;
            }
            .site-container {
                margin-bottom: 0;
                padding-bottom: 0;
            }
            .site-footer {
                margin-top: 0 !important;
            }
            .page.type-page.status-publish.entry{
                margin-bottom: 0 !important;
            }
            .read-aloud p {
                margin-bottom: 1rem;
            }
            .statblock th, .statblock td {
                padding: 0;
                text-align: center;
                border: none;
            }
            .statblock ul.abilities {
             margin-left: 0;
          }

            /* Statblock2024 ability grid — replicated from the component
               (scoped styles) at #app specificity, and pinned in PX: the
               card\'s outer width is px-fixed (850) while the theme\'s root
               font-size scales rem, so rem-sized grid columns overflow the
               half column in prod and the theme\'s word-wrap: break-word
               fractures CON/CHA. px columns + px grid font are immune to
               the theme root entirely. Values = component rems × 10. */
            #app .sb24-abilities {
                display: flex;
                flex-wrap: wrap;
                gap: 4px 8px;
                font-size: 14px;
            }
            #app .sb24-ability-cell {
                display: grid;
                grid-template-columns: 32px 23px 29px 29px;
                column-gap: 3px;
                align-items: center;
                text-align: center;
            }
            #app .sb24-ability-head {
                font-size: 9.5px;
            }
            #app .sb24-ability-abbr {
                white-space: nowrap;
                word-break: normal;
                overflow-wrap: normal;
                text-align: left;
                padding-left: 4px;
            }
            /* Edit mode widens the score column for its input (matches the
               component\'s .sb24-body--editing override). */
            #app .sb24-body--editing .sb24-ability-cell {
                grid-template-columns: 32px 52px 29px 29px;
            }
            /* 2024 CARD — full typographic pin (2026-09-21). The component is
               written in rem against a 10px root (Cedar reset, 62.5%); the theme
               root is 16px and its .entry-content h2/h3/p rules outrank the
               scoped component styles. Every value below is the component value
               converted at 1rem = 10px, anchored on #app for specificity. */
            #app .sb24-card {
                font-family: \'Source Serif 4\', Georgia, serif;
                font-size: 14px;
                line-height: 1.45;
                color: #1a1712;
                background: #fdf9ef;
                border: 1.5px solid #d0b88a;
                border-radius: 10px;
                padding: 20px 24px 24px;
            }
            #app .sb24-card p,
            #app .sb24-card h2,
            #app .sb24-card h3 {
                font-family: inherit;
                text-transform: none;
                text-shadow: none;
            }
            #app .sb24-card p {
                font-size: inherit;
                line-height: inherit;
                color: inherit;
            }
            #app .sb24-card strong,
            #app .sb24-card em,
            #app .sb24-card b,
            #app .sb24-card i {
                color: inherit;
                font-family: inherit;
            }
            #app .sb24-card .sb24-header {
                margin-bottom: 10px;
            }
            #app .sb24-card h2.sb24-name {
                margin: 0;
                font-size: 21px;
                line-height: 1.2;
                font-weight: 700;
                font-variant: small-caps;
                letter-spacing: 0.03em;
                color: #7a1f1f;
            }
            #app .sb24-card p.sb24-subtitle {
                margin: 1px 0 0;
                font-style: italic;
                color: #5a5347;
            }
            #app .sb24-card .sb24-solo-note {
                margin: -2px 0 8px;
                font-size: 12px;
                font-style: italic;
                font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif;
                color: #8a8172;
            }
            #app .sb24-card .sb24-details {
                margin-bottom: 6px;
            }
            #app .sb24-card p.sb24-line {
                margin: 1.5px 0;
            }
            #app .sb24-card .sb24-line strong {
                color: #7a1f1f;
                font-weight: 700;
            }
            #app .sb24-card .sb24-section {
                margin-top: 12px;
            }
            #app .sb24-card h3.sb24-section-title {
                margin: 0 0 6px;
                font-size: 15px;
                line-height: 1.3;
                font-weight: 700;
                font-variant: small-caps;
                letter-spacing: 0.06em;
                color: #7a1f1f;
                border-bottom: 1.5px solid #c9ab6e;
                padding-bottom: 2px;
            }
            #app .sb24-card p.sb24-entry {
                margin: 0 0 8px;
            }
            #app .sb24-card .sb24-entry strong em {
                color: #1a1712;
            }
            #app .sb24-abilities {
                margin: 10px 0;
            }
            #app .sb24-ability-head {
                font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif;
                font-weight: 600;
                letter-spacing: 0.05em;
                color: #8a8172;
            }
            #app .sb24-ability-abbr {
                font-weight: 700;
                font-variant: small-caps;
            }
            #app .sb24-ability-cell:not(.sb24-ability-head) {
                border-top: 1px solid #e6dcc6;
                padding: 2.5px 0;
            }
            #app .sb24-ability-mod {
                background: #f0e4cb;
                padding: 2.5px 0;
            }
            #app .sb24-ability-save {
                background: #e9e5da;
                padding: 2.5px 0;
            }
            select {
                padding: 1rem;
            }
            .monster-form select {
                padding-top: .9rem;
            }
            #genesis-content,
            #app {
                max-width: 100%;
                width: 100%;
            }
            .entry-content ul > li {
                list-style-type: none;
            }
            .entry-content ul ul > li {
                list-style-type: none;
            }
            .entry-content ul {
                padding-left: 0;
            }
            .entry-content h4 {
                margin-top: 0;
            }
            /* Override default button styles */
            button, input[type="button"], input[type="reset"], input[type="submit"], .button {
                color: inherit;
            }
            button:focus, button:hover, input[type="button"]:focus, input[type="button"]:hover, input[type="reset"]:focus, input[type="reset"]:hover, input[type="submit"]:focus, input[type="submit"]:hover, .site-container div.wpforms-container-full .wpforms-form input[type="submit"]:focus, .site-container div.wpforms-container-full .wpforms-form input[type="submit"]:hover, .site-container div.wpforms-container-full .wpforms-form button[type="submit"]:focus, .site-container div.wpforms-container-full .wpforms-form button[type="submit"]:hover, .button:focus, .button:hover {
                color: inherit;
            }

            /* Patreon Button Overrides */
            .patreon-universal-button a {
                text-decoration: none;
            }
            .patreon-universal-button .patreon-responsive-button {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
                padding: 0.75rem 1.5rem;
                background: #F96854;
                color: #fff;
                font-weight: 700;
                font-size: 0.9375rem;
                font-variant: small-caps;
                text-decoration: none;
                border-radius: 6px;
                transition: all 0.2s ease;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                border: none;
            }
            .patreon-universal-button .patreon-responsive-button:hover {
                background: #e63946;
                transform: translateY(-1px);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
            }
            .patreon-universal-button .patreon-responsive-button:active {
                transform: translateY(0);
            }
        ' );

    wp_add_inline_style( 'rpg-companion-overrides', rpg_companion_chrome_styles() );
}
add_action( 'wp_enqueue_scripts', 'vue_app_enqueue_assets' );

//Add Vue app root element.
function vue_app_render_root_element() {
    echo '<div id="app" data-page="statblock-maker"></div>';
}

// add_action( 'genesis_entry_content', 'vue_app_render_root_element' );


// -----------------------------------------------------------------------------
// SEO content — after main content area
// -----------------------------------------------------------------------------

add_action( 'genesis_after_content', 'rpg_statblock_seo_content' );

function rpg_statblock_seo_content() {
    ?>
    <section class="rpg-seo-section">
      <div class="rpg-seo-spacer"></div>
      <div class="rpg-seo-inner">

        <h2>D&amp;D 5e stat block maker</h2>

        <p>
          Build a D&amp;D 5th edition monster from a creature template: a brute, a skirmisher, a lurker, a caster, a defender, a
          swarm, an ooze or a dragon, each already scaled to any Challenge
          Rating from 1 to 30. Name it, choose its damage types, write its
          signature ability, and a balance check compares the sheet with
          published monsters of the same CR as you edit.
        </p>

        <p>
          Building, checking and exporting are instant and free, with no daily
          limit. Your monsters are saved in your browser.
        </p>

        <h3>Frequently asked questions</h3>

        <!-- Both answers are drafts waiting on the owner (plans/HANDOFF-maker-stands-apart-order-2026-12-13.md, section 2).
             Facts behind the second: 53 of the 93 templates follow an SRD monster and 40 are original designs. -->
        <div class="rpg-faq" itemscope itemtype="https://schema.org/FAQPage">

          <details itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
            <summary itemprop="name">Does the stat block maker use AI?</summary>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
              <p itemprop="text">
                No. Nothing on your sheet is generated, and nothing you type is
                sent to an AI model. A creature template is fixed text scaled by
                arithmetic, and the balance check compares your numbers with the
                monsters in the D&amp;D System Reference Document. If you want a
                first draft written from an idea, the
                <a href="/ai-powered-dnd-5e-monster-statblock-generator/">statblock generator</a>
                is a separate tool that does that with AI.
              </p>
            </div>
          </details>

          <details itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
            <summary itemprop="name">Was AI used to make it?</summary>
            <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
              <p itemprop="text">
                Yes, in building it. The code was written with an AI coding
                assistant, which also helped derive the creature templates from
                monsters in the System Reference Document. Where a template
                follows a published monster its card says which one; the rest are
                original designs and are marked that way.
              </p>
            </div>
          </details>

        </div>

      </div>
    </section>
    <?php
}


// -----------------------------------------------------------------------------
// Footer — inside Genesis's own footer wrapper (no gap)
// -----------------------------------------------------------------------------

add_action( 'genesis_footer', 'rpg_statblock_footer' );

function rpg_statblock_footer() {
    ?>
    <div class="rpg-footer-inner">
      <div class="rpg-footer-title">Kenji's Game Master Tools</div>
      <div class="rpg-footer-links">
        <a href="https://cros.land/kenjis-game-master-tool-updates/" target="_blank">What's new</a>
        <span>&bull;</span>
        <a href="https://cros.land" target="_blank">Blog</a>
        <span>&bull;</span>
        <a href="https://discord.gg/DJVTbkH4VG" target="_blank">Discord</a>
        <span>&bull;</span>
        <a href="https://www.patreon.com/c/ai_rpg_tookit" target="_blank">Patreon</a>
      </div>
      <div class="rpg-footer-ogl">
        Includes material from the D&amp;D System Reference Documents (SRD 5.1
        and SRD 5.2.1) by Wizards of the Coast LLC, used under the
        <a href="https://cros.land/ogl" target="_blank">Creative Commons Attribution 4.0 License</a>.
        Monster design numbers from Blog of Holding's
        <a href="https://www.blogofholding.com/?p=8469" target="_blank" rel="noopener">2024 Monster Manual on a Business Card</a>
        (CC BY 4.0) and
        <a href="https://www.blogofholding.com/?p=7338" target="_blank" rel="noopener">5e Monster Manual on a Business Card</a>
      </div>
    </div>
    <?php
}

// Runs the Genesis loop.
genesis();