// src/components/AppSidebar.tsx

import { Link } from "react-router-dom";
import { useSidebarStore } from "@/stores/uiStore";
import { useIsMobile } from "@/hooks/use-mobile";
import type { LucideIcon } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useUserStore } from "@/stores/userStore";
import { useState } from "react";
import AuthModal from "@/components/modals/authmodal/AuthModal";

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
  Blend,
  Bot,
  ChevronRight,
  ChevronsUpDown,
  Crown,
  LogOut,
  SquareTerminal,
  MessageSquare,
  FileText,
  Mic,
  Users,
  Store,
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
      title: "Playground",
      url: "/playground",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Conversations",
          url: "/playground/history",
          icon: MessageSquare,
        },
        { title: "Sources", url: "/playground/starred", icon: FileText },
        { title: "Pódcasts", url: "/playground/settings", icon: Mic },
      ],
    },
    {
      title: "Ephers",
      url: "/models",
      icon: Bot,
      items: [
        { title: "My Speakers", url: "/myEphers", icon: Users },
        { title: "Marketplace", url: "/marketplace", icon: Store },
      ],
    },
  ] as NavMainItem[],
  socialFeed: {
    name: "Social Feed",
    url: "/SocialFeed",
    icon: Blend,
  },
};

export function AppSidebar() {
  const { animate } = useSidebarStore();
  const isMobile = useIsMobile();
  const { isAuthenticated, logout } = useAuthStore();
  const { user } = useUserStore();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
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
                    <Logo className="absolute size-24 max-w-none text-white" />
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
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={DATA.socialFeed.name}>
                  <Link to={DATA.socialFeed.url}>
                    <DATA.socialFeed.icon />
                    <span className="font-heading font-bold">
                      {DATA.socialFeed.name}
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {DATA.navMain.map((item) => (
                <Collapsible
                  key={item.title}
                  asChild
                  defaultOpen={item.isActive}
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton tooltip={item.title}>
                        {item.icon && <item.icon />}
                        <span className="font-heading font-bold">
                          {item.title}
                        </span>
                        <ChevronRight className="ml-auto transition-transform duration-300 group-data-[state=open]/collapsible:rotate-90" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items?.map((subItem) => (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton asChild>
                              <Link to={subItem.url}>
                                {subItem.icon && <subItem.icon />}
                                <span className="font-heading font-bold">
                                  {subItem.title}
                                </span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              ))}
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
                          src={user.profile_image || undefined}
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
                            src={user.profile_image || undefined}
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
                          className="flex items-center gap-2 w-full font-heading font-bold"
                        >
                          <BadgeCheck />
                          Account
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Link
                          to="/Subscription"
                          className="flex items-center gap-2 w-full font-heading font-bold"
                        >
                          <Crown />
                          Subscription
                        </Link>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut />
                      <span className="font-heading font-bold">Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <SidebarMenuButton
                  size="lg"
                  onClick={() => setIsAuthModalOpen(true)}
                  tooltip="Sign In"
                >
                  <LogIn />
                  <span className="font-heading font-bold group-data-[collapsible=icon]:hidden">
                    Sign In
                  </span>
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <AuthModal isOpen={isAuthModalOpen} setIsOpen={setIsAuthModalOpen} />
    </>
  );
}
