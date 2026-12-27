"use client";

import { useState, type ReactNode } from "react";

type PageKey =
    | "overview"
    | "bots"
    | "channels"
    | "features"
    | "admins"
    | "activity"
    | "settings";

type Bot = {
    id: string;
    name: string;
    server: string;
    description: string;
    initials: string;
};

const BOTS: Bot[] = [
    {
        id: "rosearch",
        name: "RoSearch",
        server: "Scout Server",
        description: "Roblox discovery and Scout operations",
        initials: "R",
    },
    {
        id: "main",
        name: "Main Bot",
        server: "Main Server",
        description: "Dedicated bot for the main community",
        initials: "M",
    },
    {
        id: "third",
        name: "Third Bot",
        server: "Third Server",
        description: "Dedicated bot for the third community",
        initials: "T",
    },
];

const NAVIGATION: {
    section: string;
    items: { id: PageKey; label: string; icon: string }[];
}[] = [
        {
            section: "WORKSPACE",
            items: [
                { id: "overview", label: "Overview", icon: "overview" },
                { id: "bots", label: "Bot management", icon: "bots" },
                { id: "channels", label: "Channel manager", icon: "channels" },
                { id: "features", label: "Feature assignments", icon: "features" },
            ],
        },
        {
            section: "ADMINISTRATION",
            items: [
                { id: "admins", label: "Administrators", icon: "admins" },
                { id: "activity", label: "Activity logs", icon: "activity" },
                { id: "settings", label: "Settings", icon: "settings" },
            ],
        },
    ];

const PAGE_TITLES: Record<PageKey, string> = {
    overview: "Overview",
    bots: "Bot management",
    channels: "Channel manager",
    features: "Feature assignments",
    admins: "Administrators",
    activity: "Activity logs",
    settings: "Settings",
};

const ROSEARCH_FEATURES = [
    {
        name: "Scout announcements",
        description: "Send updates and announcements to the Scout team.",
    },
    {
        name: "Game discoveries",
        description: "Publish Roblox game discoveries.",
    },
    {
        name: "Exam submissions",
        description: "Send Scout exam submissions for review.",
    },
    {
        name: "Deal approvals",
        description: "Send proposed deals to the approval channel.",
    },
    {
        name: "Scout leaderboard",
        description: "Publish Scout points and leaderboard updates.",
    },
    {
        name: "Welcome messages",
        description: "Welcome new members to the Scout server.",
    },
    {
        name: "Scout applications",
        description: "Route Scout application notifications.",
    },
    {
        name: "Custom bot messages",
        description: "Send custom messages through RoSearch.",
    },
];

const ICONS: Record<string, ReactNode> = {
    overview: (
        <>
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </>
    ),
    bots: (
        <>
            <rect x="3" y="6" width="18" height="14" rx="3" />
            <path d="M8 6V4h8v2M8 12h.01M16 12h.01M9 16h6" />
        </>
    ),
    channels: (
        <>
            <path d="M4 5h16M4 12h16M4 19h16" />
            <circle cx="8" cy="5" r="1" />
            <circle cx="15" cy="12" r="1" />
            <circle cx="10" cy="19" r="1" />
        </>
    ),
    features: (
        <>
            <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
            <circle cx="16" cy="7" r="2" />
            <circle cx="8" cy="17" r="2" />
        </>
    ),
    admins: (
        <>
            <circle cx="9" cy="8" r="3" />
            <path d="M3 20c0-3.3 2.4-5 6-5s6 1.7 6 5M16 5.5a3 3 0 0 1 0 5.8M18 15c2 .5 3 2 3 4" />
        </>
    ),
    activity: (
        <>
            <path d="M3 12h4l3-8 4 16 3-8h4" />
        </>
    ),
    settings: (
        <>
            <circle cx="12" cy="12" r="3" />
            <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" />
        </>
    ),
    search: (
        <>
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
        </>
    ),
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    external: (
        <>
            <path d="M13 5h6v6M19 5l-9 9" />
            <path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
        </>
    ),
    server: (
        <>
            <rect x="3" y="4" width="18" height="7" rx="2" />
            <rect x="3" y="14" width="18" height="7" rx="2" />
            <path d="M7 7.5h.01M7 17.5h.01M11 7.5h6M11 17.5h6" />
        </>
    ),
    clock: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </>
    ),
};

function Icon({
    name,
    size = 18,
}: {
    name: string;
    size?: number;
}) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {ICONS[name] ?? ICONS.overview}
        </svg>
    );
}

function StatusPill({ children }: { children: ReactNode }) {
    return (
        <span className="status-pill">
            <span className="status-dot" />
            {children}
        </span>
    );
}

function BotMark({ initials }: { initials: string }) {
    return <div className="bot-mark">{initials}</div>;
}

function PageHeading({
    eyebrow,
    title,
    description,
    children,
}: {
    eyebrow: string;
    title: string;
    description: string;
    children?: ReactNode;
}) {
    return (
        <div className="page-heading">
            <div>
                <div className="eyebrow">{eyebrow}</div>
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
            {children && <div className="heading-actions">{children}</div>}
        </div>
    );
}

function EmptyState({
    icon,
    title,
    description,
    children,
}: {
    icon: string;
    title: string;
    description: string;
    children?: ReactNode;
}) {
    return (
        <div className="empty-state">
            <div className="empty-icon">
                <Icon name={icon} size={24} />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            {children}
        </div>
    );
}

export default function Home() {
    const [activePage, setActivePage] = useState<PageKey>("overview");
    const [selectedBot, setSelectedBot] = useState("rosearch");
    const [search, setSearch] = useState("");

    const currentBot = BOTS.find((bot) => bot.id === selectedBot) ?? BOTS[0];

    const filteredBots = BOTS.filter((bot) =>
        `${bot.name} ${bot.server} ${bot.description}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    function openBot(botId: string) {
        setSelectedBot(botId);
        setActivePage("bots");
    }

    function renderBotTable() {
        return (
            <div className="table-wrap">
                <div className="data-table bot-table">
                    <div className="table-header">
                        <span>BOT</span>
                        <span>DISCORD SERVER</span>
                        <span>CONNECTION</span>
                        <span>ASSIGNED CHANNELS</span>
                        <span />
                    </div>

                    {filteredBots.length === 0 ? (
                        <div className="table-empty">No bots match that search.</div>
                    ) : (
                        filteredBots.map((bot) => (
                            <div className="table-row" key={bot.id}>
                                <div className="bot-cell">
                                    <BotMark initials={bot.initials} />
                                    <div>
                                        <strong>{bot.name}</strong>
                                        <small>{bot.description}</small>
                                    </div>
                                </div>

                                <div className="server-cell">
                                    <Icon name="server" size={16} />
                                    <span>{bot.server}</span>
                                </div>

                                <div>
                                    <StatusPill>Not connected</StatusPill>
                                </div>

                                <div className="muted-cell">Not configured</div>

                                <div className="row-action">
                                    <button
                                        className="text-button"
                                        onClick={() => openBot(bot.id)}
                                    >
                                        Manage <Icon name="arrow" size={15} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        );
    }

    function renderOverview() {
        return (
            <>
                <PageHeading
                    eyebrow="WORKSPACE"
                    title="Overview"
                    description="A central place to manage your Discord bots and studio operations."
                >
                    <span className="preview-tag">LOCAL PREVIEW</span>
                    <button
                        className="button button-primary"
                        onClick={() => setActivePage("bots")}
                    >
                        View bot fleet <Icon name="arrow" size={16} />
                    </button>
                </PageHeading>

                <div className="metrics-grid">
                    <div className="metric">
                        <div className="metric-top">
                            <span>BOT SLOTS</span>
                            <Icon name="bots" size={17} />
                        </div>
                        <strong>03</strong>
                        <small>Three dedicated bot roles</small>
                    </div>

                    <div className="metric">
                        <div className="metric-top">
                            <span>LIVE CONNECTIONS</span>
                            <Icon name="server" size={17} />
                        </div>
                        <strong>00 <em>/ 03</em></strong>
                        <small>No Discord bots connected yet</small>
                    </div>

                    <div className="metric">
                        <div className="metric-top">
                            <span>CHANNEL ROUTES</span>
                            <Icon name="channels" size={17} />
                        </div>
                        <strong>00</strong>
                        <small>Waiting for Discord channel sync</small>
                    </div>

                    <div className="metric">
                        <div className="metric-top">
                            <span>LAST DISCORD SYNC</span>
                            <Icon name="clock" size={17} />
                        </div>
                        <strong className="metric-word">Never</strong>
                        <small>No live server data has been loaded</small>
                    </div>
                </div>

                <div className="section-heading">
                    <div>
                        <h2>Bot fleet</h2>
                        <p>Your three dedicated Discord integrations.</p>
                    </div>
                    <button
                        className="text-button"
                        onClick={() => setActivePage("bots")}
                    >
                        All bots <Icon name="arrow" size={15} />
                    </button>
                </div>

                <div className="content-grid">
                    <section className="panel fleet-panel">
                        <div className="panel-heading">
                            <div>
                                <h3>Registered bot slots</h3>
                                <p>Each bot is restricted to its own Discord server.</p>
                            </div>
                            <span className="count-label">03 TOTAL</span>
                        </div>
                        {renderBotTable()}
                    </section>

                    <aside className="panel setup-panel">
                        <div className="panel-heading">
                            <div>
                                <h3>Setup checklist</h3>
                                <p>Items required before live operation.</p>
                            </div>
                        </div>

                        <div className="checklist">
                            <div className="check-item">
                                <span className="check-number">01</span>
                                <div>
                                    <strong>Connect RoSearch</strong>
                                    <small>Connect the existing Scout bot.</small>
                                </div>
                                <span className="check-state">Pending</span>
                            </div>
                            <div className="check-item">
                                <span className="check-number">02</span>
                                <div>
                                    <strong>Configure bot servers</strong>
                                    <small>Assign each bot to its own server.</small>
                                </div>
                                <span className="check-state">Pending</span>
                            </div>
                            <div className="check-item">
                                <span className="check-number">03</span>
                                <div>
                                    <strong>Sync Discord channels</strong>
                                    <small>Load categories and channels live.</small>
                                </div>
                                <span className="check-state">Pending</span>
                            </div>
                            <div className="check-item">
                                <span className="check-number">04</span>
                                <div>
                                    <strong>Create channel routes</strong>
                                    <small>Choose where each feature operates.</small>
                                </div>
                                <span className="check-state">Pending</span>
                            </div>
                        </div>

                        <button
                            className="button button-secondary full-button"
                            onClick={() => setActivePage("settings")}
                        >
                            View setup requirements <Icon name="arrow" size={16} />
                        </button>
                    </aside>
                </div>

                <div className="notice">
                    <div className="notice-icon">
                        <Icon name="clock" size={18} />
                    </div>
                    <div>
                        <strong>Development environment</strong>
                        <p>
                            This is the dashboard interface only. Live Discord data,
                            administrator authentication, and saved assignments will be
                            connected during backend setup.
                        </p>
                    </div>
                </div>
            </>
        );
    }

    function renderBots() {
        return (
            <>
                <PageHeading
                    eyebrow="INTEGRATIONS"
                    title="Bot management"
                    description="Manage the three separate bots and their assigned Discord servers."
                >
                    <span className="preview-tag">3 BOT SLOTS</span>
                </PageHeading>

                <section className="panel">
                    <div className="panel-heading panel-heading-wrap">
                        <div>
                            <h3>All Discord bots</h3>
                            <p>
                                A bot can only read and manage channels in its assigned server.
                            </p>
                        </div>
                        <div className="table-search">
                            <Icon name="search" size={16} />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Filter bots..."
                                aria-label="Filter bots"
                            />
                        </div>
                    </div>
                    {renderBotTable()}
                </section>

                <section className="panel detail-panel">
                    <div className="panel-heading">
                        <div>
                            <div className="eyebrow">SELECTED INTEGRATION</div>
                            <h3>{currentBot.name}</h3>
                            <p>{currentBot.description}</p>
                        </div>
                        <StatusPill>Not connected</StatusPill>
                    </div>

                    <div className="detail-grid">
                        <div className="detail-field">
                            <span>Assigned Discord server</span>
                            <strong>{currentBot.server}</strong>
                        </div>
                        <div className="detail-field">
                            <span>Connection status</span>
                            <strong>Awaiting configuration</strong>
                        </div>
                        <div className="detail-field">
                            <span>Channel access</span>
                            <strong>Not synced</strong>
                        </div>
                        <div className="detail-field">
                            <span>Configuration storage</span>
                            <strong>Not connected</strong>
                        </div>
                    </div>

                    <div className="panel-footer">
                        Bot credentials will be stored securely in the hosting environment,
                        never in the public website code.
                        <button
                            className="text-button"
                            onClick={() => setActivePage("settings")}
                        >
                            Setup details <Icon name="arrow" size={15} />
                        </button>
                    </div>
                </section>
            </>
        );
    }

    function renderChannels() {
        return (
            <>
                <PageHeading
                    eyebrow="DISCORD CONFIGURATION"
                    title="Channel manager"
                    description="Choose a bot to view the categories and channels from its own server."
                />

                <section className="panel selector-panel">
                    <div>
                        <label className="field-label" htmlFor="channel-bot">
                            SELECT DISCORD BOT
                        </label>
                        <select
                            id="channel-bot"
                            value={selectedBot}
                            onChange={(event) => setSelectedBot(event.target.value)}
                            className="select-control"
                        >
                            {BOTS.map((bot) => (
                                <option key={bot.id} value={bot.id}>
                                    {bot.name} — {bot.server}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="selected-server">
                        <span>SERVER SCOPE</span>
                        <strong>
                            <Icon name="server" size={16} />
                            {currentBot.server}
                        </strong>
                        <small>Only this bot's server will be shown.</small>
                    </div>
                    <StatusPill>Awaiting connection</StatusPill>
                </section>

                <section className="panel channel-panel">
                    <EmptyState
                        icon="channels"
                        title="No Discord channels loaded"
                        description={`The categories and channels belonging to ${currentBot.server} will appear here after ${currentBot.name} is connected and its server is synchronized.`}
                    >
                        <button
                            className="button button-secondary"
                            onClick={() => setActivePage("bots")}
                        >
                            View bot connection <Icon name="arrow" size={16} />
                        </button>
                    </EmptyState>
                </section>

                <div className="notice">
                    <div className="notice-icon">
                        <Icon name="server" size={18} />
                    </div>
                    <div>
                        <strong>Channels are discovered dynamically</strong>
                        <p>
                            Admins can create and rename categories or channels directly in
                            Discord. The dashboard will fetch the current list from the
                            selected bot's server instead of relying on hard-coded channel
                            names.
                        </p>
                    </div>
                </div>
            </>
        );
    }

    function renderFeatures() {
        const isRoSearch = selectedBot === "rosearch";

        return (
            <>
                <PageHeading
                    eyebrow="AUTOMATION ROUTING"
                    title="Feature assignments"
                    description="Choose which Discord channel each bot feature should use."
                />

                <section className="panel selector-panel">
                    <div>
                        <label className="field-label" htmlFor="feature-bot">
                            SELECT DISCORD BOT
                        </label>
                        <select
                            id="feature-bot"
                            value={selectedBot}
                            onChange={(event) => setSelectedBot(event.target.value)}
                            className="select-control"
                        >
                            {BOTS.map((bot) => (
                                <option key={bot.id} value={bot.id}>
                                    {bot.name} — {bot.server}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="selected-server">
                        <span>SERVER SCOPE</span>
                        <strong>
                            <Icon name="server" size={16} />
                            {currentBot.server}
                        </strong>
                        <small>Assignments stay inside this server.</small>
                    </div>
                    <StatusPill>Not configured</StatusPill>
                </section>

                {isRoSearch ? (
                    <section className="panel">
                        <div className="panel-heading">
                            <div>
                                <h3>RoSearch feature routes</h3>
                                <p>
                                    Choose a destination channel for each feature after Discord
                                    is connected.
                                </p>
                            </div>
                            <span className="count-label">
                                {ROSEARCH_FEATURES.length} FEATURES
                            </span>
                        </div>

                        <div className="route-list">
                            {ROSEARCH_FEATURES.map((feature, index) => (
                                <div className="route-row" key={feature.name}>
                                    <div className="route-index">
                                        {String(index + 1).padStart(2, "0")}
                                    </div>
                                    <div className="route-description">
                                        <strong>{feature.name}</strong>
                                        <small>{feature.description}</small>
                                    </div>
                                    <div className="route-destination">
                                        <Icon name="channels" size={16} />
                                        <span>Channel not selected</span>
                                    </div>
                                    <StatusPill>Waiting for sync</StatusPill>
                                </div>
                            ))}
                        </div>
                    </section>
                ) : (
                    <section className="panel">
                        <EmptyState
                            icon="features"
                            title="Feature configuration not added"
                            description={`The feature list for ${currentBot.name} will be configured when this bot is set up. Its assignments will remain separate from the other bots.`}
                        />
                    </section>
                )}

                <div className="notice">
                    <div className="notice-icon">
                        <Icon name="channels" size={18} />
                    </div>
                    <div>
                        <strong>No channel IDs need to be entered manually</strong>
                        <p>
                            Once the Discord integration is working, the destination
                            selector will use the real channels fetched from the selected
                            server.
                        </p>
                    </div>
                </div>
            </>
        );
    }

    function renderAdmins() {
        return (
            <>
                <PageHeading
                    eyebrow="ACCESS CONTROL"
                    title="Administrators"
                    description="Control who can sign in and manage the GoBig Studios workspace."
                />
                <section className="panel">
                    <EmptyState
                        icon="admins"
                        title="Administrator login is not configured"
                        description="Administrator accounts and permissions will be added when the authentication system is connected."
                    >
                        <button
                            className="button button-secondary"
                            onClick={() => setActivePage("settings")}
                        >
                            View authentication setup <Icon name="arrow" size={16} />
                        </button>
                    </EmptyState>
                </section>
            </>
        );
    }

    function renderActivity() {
        return (
            <>
                <PageHeading
                    eyebrow="WORKSPACE HISTORY"
                    title="Activity logs"
                    description="Review administrative actions and bot events across the workspace."
                />
                <section className="panel">
                    <EmptyState
                        icon="activity"
                        title="No activity recorded"
                        description="Activity history will appear here after the dashboard backend and audit logging are connected."
                    />
                </section>
            </>
        );
    }

    function renderSettings() {
        return (
            <>
                <PageHeading
                    eyebrow="WORKSPACE CONFIGURATION"
                    title="Settings"
                    description="Manage the services that power your central dashboard."
                />

                <div className="settings-list">
                    <section className="panel settings-item">
                        <div className="settings-icon"><Icon name="admins" size={19} /></div>
                        <div className="settings-copy">
                            <h3>Administrator authentication</h3>
                            <p>Sign-in, session handling, and administrator permissions.</p>
                            <span className="settings-state">Not configured</span>
                        </div>
                        <span className="settings-tag">SUPABASE AUTH</span>
                    </section>

                    <section className="panel settings-item">
                        <div className="settings-icon"><Icon name="server" size={19} /></div>
                        <div className="settings-copy">
                            <h3>Shared database</h3>
                            <p>Store bot configuration, channel assignments, and audit logs.</p>
                            <span className="settings-state">Not connected</span>
                        </div>
                        <span className="settings-tag">SUPABASE DATABASE</span>
                    </section>

                    <section className="panel settings-item">
                        <div className="settings-icon"><Icon name="bots" size={19} /></div>
                        <div className="settings-copy">
                            <h3>Discord integrations</h3>
                            <p>Three separate bot processes, each restricted to one server.</p>
                            <span className="settings-state">0 of 3 connected</span>
                        </div>
                        <span className="settings-tag">DISCORD API</span>
                    </section>

                    <section className="panel settings-item">
                        <div className="settings-icon"><Icon name="activity" size={19} /></div>
                        <div className="settings-copy">
                            <h3>Website hosting</h3>
                            <p>Website deployment and environment configuration.</p>
                            <span className="settings-state">Running locally</span>
                        </div>
                        <span className="settings-tag">NEXT.JS</span>
                    </section>
                </div>

                <div className="security-note">
                    <strong>Security reminder</strong>
                    <p>
                        Discord bot tokens and Supabase secret keys must only be stored in
                        server-side environment variables. They must never be placed in
                        page components or exposed to the browser.
                    </p>
                </div>
            </>
        );
    }

    function renderPage() {
        switch (activePage) {
            case "overview":
                return renderOverview();
            case "bots":
                return renderBots();
            case "channels":
                return renderChannels();
            case "features":
                return renderFeatures();
            case "admins":
                return renderAdmins();
            case "activity":
                return renderActivity();
            case "settings":
                return renderSettings();
        }
    }

    return (
        <div className="app-shell">
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-symbol">G</div>
                    <div className="brand-copy">
                        <strong>GoBig Studios</strong>
                        <span>CONTROL CENTER</span>
                    </div>
                </div>

                <div className="workspace-switcher">
                    <div className="workspace-avatar">GB</div>
                    <div>
                        <strong>GoBig Studios</strong>
                        <small>Workspace</small>
                    </div>
                    <span className="workspace-chevron">⌄</span>
                </div>

                <nav className="sidebar-nav">
                    {NAVIGATION.map((group) => (
                        <div className="nav-group" key={group.section}>
                            <div className="nav-section-label">{group.section}</div>
                            {group.items.map((item) => (
                                <button
                                    key={item.id}
                                    className={`nav-link ${activePage === item.id ? "active" : ""
                                        }`}
                                    onClick={() => setActivePage(item.id)}
                                    aria-current={activePage === item.id ? "page" : undefined}
                                >
                                    <Icon name={item.icon} size={18} />
                                    <span>{item.label}</span>
                                </button>
                            ))}
                        </div>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <div className="connection-mini">
                        <span className="connection-mini-dot" />
                        <div>
                            <strong>Development mode</strong>
                            <small>Backend not connected</small>
                        </div>
                    </div>
                    <div className="sidebar-version">
                        <span>GOBIG STUDIOS</span>
                        <span>LOCAL BUILD</span>
                    </div>
                </div>
            </aside>

            <main className="main-area">
                <header className="topbar">
                    <div className="breadcrumbs">
                        <span>GoBig Studios</span>
                        <span className="breadcrumb-divider">/</span>
                        <strong>{PAGE_TITLES[activePage]}</strong>
                    </div>

                    <div className="topbar-right">
                        <label className="global-search">
                            <Icon name="search" size={17} />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search bots..."
                                aria-label="Search bots"
                            />
                            <kbd>⌘ K</kbd>
                        </label>
                        <span className="environment-tag">
                            <span />
                            DEVELOPMENT
                        </span>
                        <div className="user-avatar" title="GoBig Studios">
                            GB
                        </div>
                    </div>
                </header>

                <div className="page-content">{renderPage()}</div>

                <footer className="main-footer">
                    <span>GOBIG STUDIOS CONTROL CENTER</span>
                    <span>LOCAL DEVELOPMENT BUILD</span>
                </footer>
            </main>
        </div>
    );
}