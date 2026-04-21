import { Link } from "react-router-dom";
import { useSidebarStore } from "../core/store/uiStore";
import { useIsMobile } from "@/core/hooks/use-mobile";
import type { LucideIcon } from "lucide-react";
import { useAuthStore } from "@/features/auth/store/authStore";
import AuthModal from "@/features/auth/components/authmodal/AuthModal";
import { postPairingTokenToExtension } from "@/features/auth/client/extensionBridge";
import {
  useCurrentUserQuery,
  useLogoutMutation,
} from "@/features/auth/api/index";
import { useTranslation } from "react-i18next";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/animate-ui/components/radix/sidebar";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/animate-ui/primitives/radix/collapsible";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/animate-ui/components/radix/dropdown-menu";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Logo } from "@/components/Logo";

import {
  BadgeCheck,
  BookOpen,
  ChevronRight,
  ChevronsUpDown,
  FlaskConical,
  BookMarked,
  Footprints,
  LogOut,
  Swords,
  Globe,
  LogIn,
} from "lucide-react";

// Tipos
type NavSubItem = {
  title: string;
  url: string;
  icon?: LucideIcon;
};

type NavMainItem = {
  title: string;
  url: string;
  icon: LucideIcon;
  isActive?: boolean;
  items?: NavSubItem[];
};

const DATA = {
  navMain: [
    {
      title: "sidebar.debates",
      url: "/debates",
      icon: Swords,
    },
    {
      title: "sidebar.ephers_lab",
      url: "/ephers-lab",
      icon: FlaskConical,
    },
    {
      title: "sidebar.developer_sites",
      url: "/developer/my-sites",
      icon: Globe,
    },
    {
      title: "sidebar.documentation",
      url: "#",
      icon: BookOpen,
      isActive: false,
      items: [
        {
          title: "sidebar.create_ephers",
          url: "/docs/create-ephers",
          icon: BookMarked,
        },
        {
          title: "sidebar.generate_debate",
          url: "/docs/generate-debate",
          icon: Footprints,
        },
        {
          title: "sidebar.link_epher",
          url: "/docs/link-epher",
          icon: Globe,
        },
        {
          title: "sidebar.faq",
          url: "/docs/faq",
          icon: BookOpen,
        },
      ],
    },
  ] as NavMainItem[],
};

export function AppSidebar() {
  const {
    animate,
    isAuthModalOpen,
    setIsAuthModalOpen,
    fromExtension,
    authModalInitialView,
    setAuthModalInitialView,
  } = useSidebarStore();
  const isMobile = useIsMobile();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const { data: user } = useCurrentUserQuery();
  const logoutMutation = useLogoutMutation();
  const { t } = useTranslation();

  const firstLetter = user?.username?.charAt(0)?.toUpperCase() ?? "?";
  const placeholderUrl = `https://placehold.co/150x150/1a1a1a/ffffff?text=${encodeURIComponent(firstLetter)}`;
  const profileImageSrc = user?.profile_picture_url ?? placeholderUrl;

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
  };

  const sidebarThemeClassName =
    "border-r border-retro-ink/20 bg-retro-canvas/95 text-retro-ink backdrop-blur-md [--sidebar:var(--retro-canvas)] [--sidebar-foreground:var(--retro-ink)] [--sidebar-accent:rgb(232_232_198/0.1)] [--sidebar-accent-foreground:var(--retro-ink)] [--sidebar-border:rgb(232_232_198/0.2)] [--sidebar-ring:var(--retro-ink)]";

  const navButtonClassName =
    "h-11 rounded-none border border-transparent text-retro-ink/85 hover:bg-retro-ink/10 hover:text-retro-ink data-[active=true]:border-retro-ink/30 data-[active=true]:bg-retro-ink/10";

  return (
    <>
      <Sidebar
        collapsible={animate ? "icon" : "none"}
        className={sidebarThemeClassName}
      >
        <SidebarHeader className="border-b border-retro-ink/15 px-3 py-3">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                asChild
                className="h-14 overflow-visible rounded-none border border-transparent text-retro-ink hover:bg-retro-ink/10 group-data-[collapsible=icon]:overflow-hidden"
              >
                <Link to="/">
                  <div className="relative flex aspect-square size-8 items-center justify-center rounded-lg">
                    <Logo className="absolute size-24 max-w-none text-retro-ink" />
                  </div>
                  <div className="flex flex-col flex-1 text-left gap-1 ml-2 z-10">
                    <span className="truncate font-heading text-2xl font-black leading-none tracking-widest uppercase">
                      Ephemeral
                    </span>
                    <span className="truncate text-[10px] font-mono leading-none tracking-[0.2em] uppercase text-retro-ink/60">
                      dev version
                    </span>
                  </div>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent className="px-2 py-3">
          <SidebarGroup>
            <SidebarGroupLabel className="px-2 font-mono text-[10px] tracking-[0.24em] uppercase text-retro-ink/55">
              {t("sidebar.platform")}
            </SidebarGroupLabel>
            <SidebarMenu>
              {DATA.navMain.map((item) =>
                item.items ? (
                  <Collapsible
                    key={item.title}
                    asChild
                    defaultOpen={item.isActive}
                    className="group/collapsible"
                  >
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          tooltip={item.title}
                          className={navButtonClassName}
                        >
                          {item.icon && <item.icon className="size-5" />}
                          <span className="font-heading font-black text-lg tracking-widest uppercase">
                            {t(item.title)}
                          </span>
                          <ChevronRight className="ml-auto size-4 transition-transform duration-300 group-data-[state=open]/collapsible:rotate-90" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub className="mx-2 border-retro-ink/20 py-1">
                          {item.items.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton
                                asChild
                                className="rounded-none text-retro-ink/75 hover:bg-retro-ink/8 hover:text-retro-ink"
                              >
                                <Link to={subItem.url}>
                                  {subItem.icon && (
                                    <subItem.icon className="size-4" />
                                  )}
                                  <span className="font-heading text-sm font-black tracking-[0.18em] uppercase">
                                    {t(subItem.title)}
                                  </span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                ) : (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      className={navButtonClassName}
                    >
                      <Link to={item.url}>
                        {item.icon && <item.icon className="size-5" />}
                        <span className="font-heading font-black text-lg tracking-widest uppercase">
                          {t(item.title)}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ),
              )}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t border-retro-ink/15 px-3 py-3">
          <SidebarMenu>
            <SidebarMenuItem>
              {isAuthenticated && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <SidebarMenuButton
                      size="lg"
                      className="h-12 rounded-none border border-retro-ink/20 bg-retro-ink/5 text-retro-ink hover:bg-retro-ink/10 data-[state=open]:bg-retro-ink/12 data-[state=open]:text-retro-ink"
                    >
                      <Avatar className="h-8 w-8 rounded-lg">
                        <AvatarImage
                          src={profileImageSrc}
                          alt={user.username}
                        />
                        <AvatarFallback className="rounded-lg">
                          {user.username.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="grid flex-1 text-left text-sm leading-tight">
                        <span className="truncate font-semibold font-body">
                          {user.username}
                        </span>
                      </div>
                      <ChevronsUpDown className="ml-auto size-4" />
                    </SidebarMenuButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-none border border-retro-ink/20 bg-retro-canvas/95 text-retro-ink backdrop-blur-md"
                    side={isMobile ? "bottom" : "right"}
                    align="end"
                    sideOffset={4}
                  >
                    <DropdownMenuLabel className="p-0 font-normal">
                      <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                        <Avatar className="h-8 w-8 rounded-lg">
                          <AvatarImage
                            src={profileImageSrc}
                            alt={user.username}
                          />
                          <AvatarFallback className="rounded-lg">
                            {user.username.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="grid flex-1 text-left text-sm leading-tight">
                          <span className="truncate font-semibold font-body">
                            {user.username}
                          </span>
                          <span className="truncate text-xs font-body">
                            {user.email}
                          </span>
                        </div>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem className="rounded-none focus:bg-retro-ink/10 focus:text-retro-ink">
                        <Link
                          to="/myProfile"
                          className="flex w-full items-center gap-2 font-heading text-base font-black tracking-[0.16em] uppercase"
                        >
                          <BadgeCheck className="size-5" />
                          {t("sidebar.my_account")}
                        </Link>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="rounded-none focus:bg-retro-ink/10 focus:text-retro-ink"
                    >
                      <LogOut className="size-5" />
                      <span className="font-heading text-base font-black tracking-[0.16em] uppercase">
                        {t("sidebar.logout")}
                      </span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <SidebarMenuButton
                  size="lg"
                  className="h-12 rounded-none border border-retro-ink/20 bg-retro-ink/5 text-retro-ink hover:bg-retro-ink/10"
                  onClick={() => {
                    setAuthModalInitialView("login");
                    setIsAuthModalOpen(true);
                  }}
                  tooltip="Sign In"
                >
                  <LogIn className="size-5" />
                  <span className="font-heading text-base font-black tracking-[0.16em] uppercase group-data-[collapsible=icon]:hidden">
                    Sign In
                  </span>
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <AuthModal
        isOpen={isAuthModalOpen}
        setIsOpen={setIsAuthModalOpen}
        onLoginSuccess={fromExtension ? postPairingTokenToExtension : undefined}
        initialView={authModalInitialView}
      />
    </>
  );
}
