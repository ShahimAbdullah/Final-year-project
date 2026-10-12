// AI-assisted search-and-rescue quadcopter — concept assembly, units mm.
// Not a fabrication-ready or structurally qualified flight frame.
// part="assembly" / "frame" / "camera_mount". Propeller discs are envelopes.
part="assembly";
wheelbase=450;
rotor_offset=wheelbase/(2*sqrt(2));
prop_diameter=254;
body_size=140;
arm_width=24;
arm_height=12;
$fn=48;
module plate(z){translate([0,0,z]) difference(){cube([body_size,body_size,3],center=true);for(x=[-50,50],y=[-50,50])translate([x,y,0])cylinder(h=6,d=4,center=true);}}
module frame(){
  color("dimgray")for(a=[45,135,225,315])rotate([0,0,a])translate([wheelbase/4,0,0])cube([wheelbase/2,arm_width,arm_height],center=true);
  color("slategray"){plate(10);plate(35);}
  color("gray")for(x=[-50,50],y=[-50,50])translate([x,y,22.5])cylinder(h=22,d=7,center=true);
  color("gray")for(x=[-55,55],y=[-50,50])translate([x,y,-37])cylinder(h=60,d=8,center=true);
  color("black")for(x=[-55,55])translate([x,0,-67])cube([10,155,8],center=true);
}
module camera_mount(){
  difference(){union(){translate([0,0,0])cube([42,38,3],center=true);translate([0,-17,14])cube([42,3,28],center=true);}
    for(x=[-15,15])translate([x,0,0])cylinder(h=8,d=3.2,center=true);
    translate([0,-17,14])rotate([90,0,0])cylinder(h=8,d=16,center=true);
  }
}
module payload(){
  color("darkorange")translate([0,0,48])cube([135,44,25],center=true); // battery placeholder
  color("navy")translate([0,0,23])cube([85,56,12],center=true); // Pi placeholder
  color("green")translate([0,45,45])cube([60,45,18],center=true); // autopilot placeholder
  color("silver")translate([0,0,99])cylinder(h=58,d=6,center=true);
  color("white")translate([0,0,130])cylinder(h=8,d=48,center=true); // GPS placeholder
  color("royalblue")translate([0,-78,-18])camera_mount();
  color("black")translate([0,-97,-3])rotate([90,0,0])cylinder(h=10,d=14,center=true);
}
module motors(){for(x=[-rotor_offset,rotor_offset],y=[-rotor_offset,rotor_offset]){
  color("firebrick")translate([x,y,14])cylinder(h=24,d=28,center=true);
  color([0.3,0.6,0.9,0.18])translate([x,y,28])cylinder(h=1,d=prop_diameter,center=true);
}}
if(part=="assembly"){frame();payload();motors();}
if(part=="frame")frame();
if(part=="camera_mount")camera_mount();
