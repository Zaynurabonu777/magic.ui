import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { AuroraText } from "@/components/ui/aurora-text";
import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import { CoolMode } from "@/components/ui/cool-mode";
import { Particles } from "@/components/ui/particles";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import { ShinyButton } from "@/components/ui/shiny-button"

export default function Add() {
  return (
    <>
      <div className="flex items-start justify-end p-8 bg-white dark:bg-black transition-colors duration-500">
        <AnimatedThemeToggler />
      </div>
      <div className="flex items-center justify-center font-bold text-5xl">
        <AuroraText>Welcome</AuroraText>
      </div>
      <div className="relative h-[500px] w-full overflow-hidden">
        <BorderBeam />
      </div>
      <div className="flex items-center justify-center">
        <div className="mt-6">
          <CoolMode>
            <Button>Click Me!</Button>
          </CoolMode>
        </div>
      </div>
      <div className="fixed inset-0 -z-10">
        <Particles />
      </div>
      <SmoothCursor />
      <div className="flex justify-between">
        
        <ShinyButton>Previous page</ShinyButton> 
        <ShinyButton>Next page</ShinyButton> 
      </div>
      
    </>
  );
}
