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
  SidebarRail,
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
  ChevronsUpDown as _ChevronsUpDown,
  LogIn,
  ChevronsUpDown as __Cu,
} from "lucide-react";
import {
  BadgeCheck as _BadgeCheck,
  Blend as _Blend,
  ChevronsUpDown as ___Cu,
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
          title: "sidebar.introduction",
          url: "/docs/introduction",
          icon: BookMarked,
        },
        {
          title: "sidebar.first_steps",
          url: "/docs/first-steps",
          icon: Footprints,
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

  return (
    <>
      <Sidebar collapsible={animate ? "icon" : "none"}>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                asChild
                className="overflow-visible group-data-[collapsible=icon]:overflow-hidden"
              >
                <Link to="/">
                  <div className="relative flex aspect-square size-8 items-center justify-center rounded-lg">
                    <Logo className="absolute size-24 max-w-none sidebar-foreground" />
                  </div>
                  <div className="flex flex-col flex-1 text-left gap-1 ml-2 z-10">
                    <span className="text-xl truncate font-heading font-bold leading-none">
                      Ephemeral
                    </span>
                    <span className="truncate text-xs font-primary leading-none">
                      dev version
                    </span>
                  </div>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>{t("sidebar.platform")}</SidebarGroupLabel>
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
                        <SidebarMenuButton tooltip={item.title}>
                          {item.icon && <item.icon className="size-5" />}
                          <span className="font-heading font-bold text-xl uppercase">
                            {t(item.title)}
                          </span>
                          <ChevronRight className="ml-auto size-4 transition-transform duration-300 group-data-[state=open]/collapsible:rotate-90" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.items.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton asChild>
                                <Link to={subItem.url}>
                                  {subItem.icon && (
                                    <subItem.icon className="size-4" />
                                  )}
                                  <span className="font-heading font-bold text-base uppercase">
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
                    <SidebarMenuButton asChild tooltip={item.title}>
                      <Link to={item.url}>
                        {item.icon && <item.icon className="size-5" />}
                        <span className="font-heading font-bold text-xl uppercase">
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

        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              {isAuthenticated && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <SidebarMenuButton
                      size="lg"
                      className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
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
                    className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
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
                      <DropdownMenuItem>
                        <Link
                          to="/myProfile"
                          className="flex items-center gap-2 w-full font-heading font-bold text-lg uppercase"
                        >
                          <BadgeCheck className="size-5" />
                          {t("sidebar.my_account")}
                        </Link>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="size-5" />
                      <span className="font-heading font-bold text-lg uppercase">
                        {t("sidebar.logout")}
                      </span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <SidebarMenuButton
                  size="lg"
                  onClick={() => {
                    setAuthModalInitialView("login");
                    setIsAuthModalOpen(true);
                  }}
                  tooltip="Sign In"
                >
                  <LogIn className="size-5" />
                  <span className="font-heading font-bold group-data-[collapsible=icon]:hidden text-lg uppercase">
                    Sign In
                  </span>
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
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
