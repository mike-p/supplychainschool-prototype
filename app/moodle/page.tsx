"use client";

import { PageLayout, PageHeader } from "@/components/layout/page-layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { colors, typography, spacing } from "@/lib/design-system";

export default function MoodleStyleguidePage() {
  return (
    <PageLayout showBreadcrumbs={true} maxWidth="7xl">
      <PageHeader
        title="Design System"
        subtitle="Component library and design tokens for Supply Chain Sustainability School"
      />

      <div className="space-y-16">
        {/* Design Tokens */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Design Tokens</h2>
          <p className="text-muted-foreground mb-8">
            Foundation design tokens: colors, typography, spacing, and border radius.
          </p>

          <div className="space-y-12">
            {/* Colors */}
            <div>
              <h3 className="text-2xl font-heading font-semibold mb-4">Colors</h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold mb-3">Brand Colors</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    <div>
                      <div className="h-24 rounded-lg bg-[#22384E] mb-2 border border-border"></div>
                      <p className="text-xs font-medium">Primary</p>
                      <p className="text-xs text-muted-foreground">#22384E</p>
                    </div>
                    <div>
                      <div className="h-24 rounded-lg bg-[#158FDD] mb-2 border border-border"></div>
                      <p className="text-xs font-medium">Accent</p>
                      <p className="text-xs text-muted-foreground">#158FDD</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Blue Scale</h4>
                  <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-9 gap-4">
                    {Object.entries(colors)
                      .filter(([key]) => key.startsWith("blue"))
                      .sort(([a], [b]) => {
                        const numA = parseInt(a.replace("blue", ""));
                        const numB = parseInt(b.replace("blue", ""));
                        return numA - numB;
                      })
                      .map(([key, value]) => (
                        <div key={key}>
                          <div
                            className="h-20 rounded-lg mb-2 border border-border"
                            style={{ backgroundColor: value }}
                          ></div>
                          <p className="text-xs font-medium">{key}</p>
                          <p className="text-xs text-muted-foreground">{value}</p>
                        </div>
                      ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Red Scale</h4>
                  <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-9 gap-4">
                    {Object.entries(colors)
                      .filter(([key]) => key.startsWith("red"))
                      .sort(([a], [b]) => {
                        const numA = parseInt(a.replace("red", ""));
                        const numB = parseInt(b.replace("red", ""));
                        return numA - numB;
                      })
                      .map(([key, value]) => (
                        <div key={key}>
                          <div
                            className="h-20 rounded-lg mb-2 border border-border"
                            style={{ backgroundColor: value }}
                          ></div>
                          <p className="text-xs font-medium">{key}</p>
                          <p className="text-xs text-muted-foreground">{value}</p>
                        </div>
                      ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Amber Scale</h4>
                  <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-9 gap-4">
                    {Object.entries(colors)
                      .filter(([key]) => key.startsWith("amber"))
                      .sort(([a], [b]) => {
                        const numA = parseInt(a.replace("amber", ""));
                        const numB = parseInt(b.replace("amber", ""));
                        return numA - numB;
                      })
                      .map(([key, value]) => (
                        <div key={key}>
                          <div
                            className="h-20 rounded-lg mb-2 border border-border"
                            style={{ backgroundColor: value }}
                          ></div>
                          <p className="text-xs font-medium">{key}</p>
                          <p className="text-xs text-muted-foreground">{value}</p>
                        </div>
                      ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Yellow Scale</h4>
                  <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-9 gap-4">
                    {Object.entries(colors)
                      .filter(([key]) => key.startsWith("yellow"))
                      .sort(([a], [b]) => {
                        const numA = parseInt(a.replace("yellow", ""));
                        const numB = parseInt(b.replace("yellow", ""));
                        return numA - numB;
                      })
                      .map(([key, value]) => (
                        <div key={key}>
                          <div
                            className="h-20 rounded-lg mb-2 border border-border"
                            style={{ backgroundColor: value }}
                          ></div>
                          <p className="text-xs font-medium">{key}</p>
                          <p className="text-xs text-muted-foreground">{value}</p>
                        </div>
                      ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Green Scale</h4>
                  <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-9 gap-4">
                    {Object.entries(colors)
                      .filter(([key]) => key.startsWith("green"))
                      .sort(([a], [b]) => {
                        const numA = parseInt(a.replace("green", ""));
                        const numB = parseInt(b.replace("green", ""));
                        return numA - numB;
                      })
                      .map(([key, value]) => (
                        <div key={key}>
                          <div
                            className="h-20 rounded-lg mb-2 border border-border"
                            style={{ backgroundColor: value }}
                          ></div>
                          <p className="text-xs font-medium">{key}</p>
                          <p className="text-xs text-muted-foreground">{value}</p>
                        </div>
                      ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Status Colors (Semantic Tokens)</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="h-20 rounded-lg mb-2 border border-border" style={{ backgroundColor: colors.error }}></div>
                      <p className="text-xs font-medium">Error</p>
                      <p className="text-xs text-muted-foreground">{colors.error}</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg mb-2 border border-border" style={{ backgroundColor: colors.success }}></div>
                      <p className="text-xs font-medium">Success</p>
                      <p className="text-xs text-muted-foreground">{colors.success}</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg mb-2 border border-border" style={{ backgroundColor: colors.warning }}></div>
                      <p className="text-xs font-medium">Warning</p>
                      <p className="text-xs text-muted-foreground">{colors.warning}</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg mb-2 border border-border" style={{ backgroundColor: colors.info }}></div>
                      <p className="text-xs font-medium">Info</p>
                      <p className="text-xs text-muted-foreground">{colors.info}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Secondary Colors</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    <div>
                      <div className="h-20 rounded-lg mb-2 border border-border" style={{ backgroundColor: colors.teal }}></div>
                      <p className="text-xs font-medium">Teal</p>
                      <p className="text-xs text-muted-foreground">{colors.teal}</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg mb-2 border border-border" style={{ backgroundColor: colors.cyan }}></div>
                      <p className="text-xs font-medium">Cyan</p>
                      <p className="text-xs text-muted-foreground">{colors.cyan}</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg mb-2 border border-border" style={{ backgroundColor: colors.indigo }}></div>
                      <p className="text-xs font-medium">Indigo</p>
                      <p className="text-xs text-muted-foreground">{colors.indigo}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Neutrals</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="h-20 rounded-lg mb-2 border border-border" style={{ backgroundColor: colors.white }}></div>
                      <p className="text-xs font-medium">White</p>
                      <p className="text-xs text-muted-foreground">{colors.white}</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg mb-2 border border-border" style={{ backgroundColor: colors.neutral50 }}></div>
                      <p className="text-xs font-medium">Neutral 50</p>
                      <p className="text-xs text-muted-foreground">{colors.neutral50}</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg mb-2 border border-border" style={{ backgroundColor: colors.neutral100 }}></div>
                      <p className="text-xs font-medium">Neutral 100</p>
                      <p className="text-xs text-muted-foreground">{colors.neutral100}</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg mb-2 border border-border" style={{ backgroundColor: colors.neutral900 }}></div>
                      <p className="text-xs font-medium">Neutral 900</p>
                      <p className="text-xs text-muted-foreground">{colors.neutral900}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Typography */}
            <div>
              <h3 className="text-2xl font-heading font-semibold mb-4">Typography</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Heading Font</p>
                  <div className="p-4 border rounded-lg">
                    <p className="text-lg" style={{ fontFamily: typography.heading.fontFamily }}>
                      {typography.heading.fontFamily}
                    </p>
                    <div className="mt-2 space-y-1">
                      <p
                        style={{
                          fontFamily: typography.heading.fontFamily,
                          fontWeight: typography.heading.weights.regular,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        Regular (400) - The quick brown fox jumps over the lazy dog
                      </p>
                      <p
                        style={{
                          fontFamily: typography.heading.fontFamily,
                          fontWeight: typography.heading.weights.semibold,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        Semibold (600) - The quick brown fox jumps over the lazy dog
                      </p>
                      <p
                        style={{
                          fontFamily: typography.heading.fontFamily,
                          fontWeight: typography.heading.weights.bold,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        Bold (700) - The quick brown fox jumps over the lazy dog
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t text-xs text-muted-foreground">
                      <p>Letter spacing: -0.02em (all headings)</p>
                      <p className="mt-1">H1 tracking: tight</p>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Body Font</p>
                  <div className="p-4 border rounded-lg">
                    <p className="text-lg" style={{ fontFamily: typography.body.fontFamily }}>
                      {typography.body.fontFamily}
                    </p>
                    <div className="mt-2 space-y-1">
                      <p
                        style={{
                          fontFamily: typography.body.fontFamily,
                          fontWeight: typography.body.weights.regular,
                        }}
                      >
                        Regular (400) - The quick brown fox jumps over the lazy dog
                      </p>
                      <p
                        style={{
                          fontFamily: typography.body.fontFamily,
                          fontWeight: typography.body.weights.medium,
                        }}
                      >
                        Medium (500) - The quick brown fox jumps over the lazy dog
                      </p>
                      <p
                        style={{
                          fontFamily: typography.body.fontFamily,
                          fontWeight: typography.body.weights.semibold,
                        }}
                      >
                        Semibold (600) - The quick brown fox jumps over the lazy dog
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t text-xs text-muted-foreground">
                      <p>Font features: rlig 1, calt 1</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Spacing */}
            <div>
              <h3 className="text-2xl font-heading font-semibold mb-4">Spacing</h3>
              <div className="space-y-2">
                {Object.entries(spacing).map(([key, value]) => {
                  // Convert rem to pixels for visual scaling (multiply by 4 for better visibility)
                  const remValue = parseFloat(value);
                  const pixelWidth = remValue * 16; // Convert rem to px
                  const visualWidth = pixelWidth * 4; // Scale up 4x for visibility
                  return (
                    <div key={key} className="flex items-center gap-4">
                      <div className="w-20 text-sm font-medium">{key}</div>
                      <div className="h-8 bg-blue-100 rounded" style={{ width: `${visualWidth}px` }}></div>
                      <div className="w-24 text-xs text-muted-foreground">{value}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Border Radius */}
            <div>
              <h3 className="text-2xl font-heading font-semibold mb-4">Border Radius</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-3">Base radius: <code className="text-xs bg-muted px-1.5 py-0.5 rounded">--radius: 0.5rem</code></p>
                  <div className="flex flex-wrap gap-4 items-end">
                    <div>
                      <div className="w-24 h-24 bg-primary rounded-sm mb-2 flex items-center justify-center">
                        <span className="text-white text-xs font-medium">sm</span>
                      </div>
                      <p className="text-xs font-medium">sm</p>
                      <p className="text-xs text-muted-foreground">calc(var(--radius) - 4px)</p>
                    </div>
                    <div>
                      <div className="w-24 h-24 bg-primary rounded-md mb-2 flex items-center justify-center">
                        <span className="text-white text-xs font-medium">md</span>
                      </div>
                      <p className="text-xs font-medium">md</p>
                      <p className="text-xs text-muted-foreground">calc(var(--radius) - 2px)</p>
                    </div>
                    <div>
                      <div className="w-24 h-24 bg-primary rounded-lg mb-2 flex items-center justify-center">
                        <span className="text-white text-xs font-medium">lg</span>
                      </div>
                      <p className="text-xs font-medium">lg</p>
                      <p className="text-xs text-muted-foreground">var(--radius) = 0.5rem</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Semantic UI Colors */}
            <div>
              <h3 className="text-2xl font-heading font-semibold mb-4">Semantic UI Colors</h3>
              <p className="text-sm text-muted-foreground mb-4">
                These colors are used for UI elements and adapt to the theme. They use HSL values defined in CSS variables.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <div className="h-20 rounded-lg mb-2 border border-border bg-background"></div>
                  <p className="text-xs font-medium">Background</p>
                  <p className="text-xs text-muted-foreground">hsl(var(--background))</p>
                </div>
                <div>
                  <div className="h-20 rounded-lg mb-2 border border-border bg-foreground"></div>
                  <p className="text-xs font-medium">Foreground</p>
                  <p className="text-xs text-muted-foreground">hsl(var(--foreground))</p>
                </div>
                <div>
                  <div className="h-20 rounded-lg mb-2 border border-border bg-card"></div>
                  <p className="text-xs font-medium">Card</p>
                  <p className="text-xs text-muted-foreground">hsl(var(--card))</p>
                </div>
                <div>
                  <div className="h-20 rounded-lg mb-2 border border-border bg-muted"></div>
                  <p className="text-xs font-medium">Muted</p>
                  <p className="text-xs text-muted-foreground">hsl(var(--muted))</p>
                </div>
                <div>
                  <div className="h-20 rounded-lg mb-2 border border-border" style={{ borderColor: "hsl(var(--border))" }}></div>
                  <p className="text-xs font-medium">Border</p>
                  <p className="text-xs text-muted-foreground">hsl(var(--border))</p>
                </div>
                <div>
                  <div className="h-20 rounded-lg mb-2 border border-border" style={{ borderColor: "hsl(var(--input))" }}></div>
                  <p className="text-xs font-medium">Input</p>
                  <p className="text-xs text-muted-foreground">hsl(var(--input))</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Components Overview */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Components</h2>
          <p className="text-muted-foreground">
            Reusable UI components built with Bootstrap, styled to match our design system.
          </p>
        </section>

        {/* Button */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Button</h2>
          <p className="text-muted-foreground mb-8">
            Buttons are used for primary actions. Use the primary button for the main action, and secondary/outline
            buttons for secondary actions.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Variants</h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="default">Primary</Button>
                <Button variant="accent">Accent</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Primary Button</h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="default">Primary Button</Button>
                <Button variant="default" disabled>
                  Disabled
                </Button>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Accent Button</h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="accent">Accent Button</Button>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Secondary Button</h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="secondary">Secondary Button</Button>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Outline Button</h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="outline">Outline</Button>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Ghost Button</h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="ghost">Ghost</Button>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Button Sizes</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
                <Button size="icon">🚀</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Card */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Card</h2>
          <p className="text-muted-foreground mb-8">
            Cards are used to display content in a contained, visually distinct container.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Card with Header and Footer</h3>
              <Card>
                <CardHeader>
                  <CardTitle>Card with Header and Footer</CardTitle>
                  <CardDescription>Card description goes here</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Card content area with some example text.</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" size="sm">
                    Action
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        {/* Form */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Form</h2>
          <p className="text-muted-foreground mb-8">
            Form controls for user input: text inputs, selects, checkboxes, and radio buttons.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Text Input</h3>
              <div className="max-w-md space-y-2">
                <Label htmlFor="moodle-name">Name</Label>
                <input
                  id="moodle-name"
                  type="text"
                  placeholder="Enter your name"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Select Dropdown</h3>
              <div className="max-w-md space-y-2">
                <Label htmlFor="moodle-select">Choose an option</Label>
                <select
                  id="moodle-select"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option>Option 1</option>
                  <option>Option 2</option>
                  <option>Option 3</option>
                </select>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Checkboxes and Radio Buttons</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="moodle-checkbox"
                    className="h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <Label htmlFor="moodle-checkbox">Checkbox option</Label>
                </div>
                <RadioGroup defaultValue="option-one">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option-one" id="moodle-radio-1" />
                    <Label htmlFor="moodle-radio-1">Radio option 1</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option-two" id="moodle-radio-2" />
                    <Label htmlFor="moodle-radio-2">Radio option 2</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>
        </section>

        {/* Badge */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Badge</h2>
          <p className="text-muted-foreground mb-8">
            Badges are used to display status, labels, or counts.
          </p>

          <div className="flex flex-wrap gap-4">
            <Badge variant="default">Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="required">Required</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="level-foundation">Foundation</Badge>
            <Badge variant="level-intermediate">Intermediate</Badge>
            <Badge variant="level-advanced">Advanced</Badge>
          </div>
        </section>

        {/* Navigation */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Navigation</h2>
          <p className="text-muted-foreground mb-8">
            Navigation components: navbar, tabs, and dropdowns.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-heading font-semibold mb-3">Tabs</h3>
              <Tabs defaultValue="active" className="w-full">
                <TabsList>
                  <TabsTrigger value="active">Active</TabsTrigger>
                  <TabsTrigger value="link1">Link</TabsTrigger>
                  <TabsTrigger value="link2">Link</TabsTrigger>
                </TabsList>
                <TabsContent value="active" className="mt-4">
                  <Card>
                    <CardContent className="pt-6">
                      <p>Active tab content goes here.</p>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="link1" className="mt-4">
                  <Card>
                    <CardContent className="pt-6">
                      <p>Link 1 tab content goes here.</p>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="link2" className="mt-4">
                  <Card>
                    <CardContent className="pt-6">
                      <p>Link 2 tab content goes here.</p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* Progress Indicator */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Progress</h2>
          <p className="text-muted-foreground mb-8">
            Progress bars to show completion status.
          </p>

          <div className="space-y-6 max-w-md">
            <div>
              <p className="text-sm text-muted-foreground mb-2">45% Complete</p>
              <Progress value={45} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">100% Complete</p>
              <Progress value={100} />
            </div>
          </div>
        </section>

        {/* Alerts */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Alert</h2>
          <p className="text-muted-foreground mb-8">
            Alert messages for notifications and feedback.
          </p>

          <div className="space-y-4 max-w-2xl">
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="pt-6">
                <p className="text-sm text-blue-900">
                  <strong>Info:</strong> This is an informational alert message.
                </p>
              </CardContent>
            </Card>
            <Card className="border-green-200 bg-green-50">
              <CardContent className="pt-6">
                <p className="text-sm text-green-900">
                  <strong>Success:</strong> Your action was completed successfully.
                </p>
              </CardContent>
            </Card>
            <Card className="border-yellow-200 bg-yellow-50">
              <CardContent className="pt-6">
                <p className="text-sm text-yellow-900">
                  <strong>Warning:</strong> Please review this information before proceeding.
                </p>
              </CardContent>
            </Card>
            <Card className="border-red-200 bg-red-50">
              <CardContent className="pt-6">
                <p className="text-sm text-red-900">
                  <strong>Error:</strong> Something went wrong. Please try again.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Modals */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Modal</h2>
          <p className="text-muted-foreground mb-2">
            Modal dialogs for focused interactions.
          </p>
          <p className="text-sm text-muted-foreground">
            Note: Modals require JavaScript. See Bootstrap documentation for implementation.
          </p>
        </section>

        {/* Tables */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Table</h2>
          <p className="text-muted-foreground mb-8">
            Tables for displaying structured data.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-border rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-neutral-100">
                  <th className="border border-border px-4 py-2 text-left font-heading font-semibold">Name</th>
                  <th className="border border-border px-4 py-2 text-left font-heading font-semibold">Status</th>
                  <th className="border border-border px-4 py-2 text-left font-heading font-semibold">Progress</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-border px-4 py-2">Course 1</td>
                  <td className="border border-border px-4 py-2">
                    <Badge variant="success">Completed</Badge>
                  </td>
                  <td className="border border-border px-4 py-2">100%</td>
                </tr>
                <tr>
                  <td className="border border-border px-4 py-2">Course 2</td>
                  <td className="border border-border px-4 py-2">
                    <Badge variant="info">In Progress</Badge>
                  </td>
                  <td className="border border-border px-4 py-2">65%</td>
                </tr>
                <tr>
                  <td className="border border-border px-4 py-2">Course 3</td>
                  <td className="border border-border px-4 py-2">
                    <Badge variant="secondary">Not Started</Badge>
                  </td>
                  <td className="border border-border px-4 py-2">0%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Moodle-Specific Components */}
        <section>
          <h2 className="text-3xl font-heading font-bold mb-2">Moodle-Specific Components</h2>
          <p className="text-muted-foreground mb-8">
            Examples of how the design system is applied to real Moodle patterns.
          </p>

          <div className="space-y-12">
            {/* Global Chrome */}
            <div>
              <h3 className="text-2xl font-heading font-semibold mb-4">Global Chrome: Header, Navigation, Footer</h3>
              <p className="text-sm text-muted-foreground mb-4">
                High-level page frame using the site header, primary navigation, and footer.
              </p>
              <Card className="border-dashed">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="border-b pb-4">
                      <div className="flex items-center justify-between">
                        <a href="#" className="text-lg font-heading font-semibold text-primary hover:underline">
                          Supply Chain Sustainability School
                        </a>
                        <nav>
                          <ul className="flex gap-4">
                            <li><a href="#" className="text-sm hover:underline">Dashboard</a></li>
                            <li><a href="#" className="text-sm hover:underline">My courses</a></li>
                            <li><a href="#" className="text-sm hover:underline">Help</a></li>
                          </ul>
                        </nav>
                      </div>
                    </div>
                    {/* Breadcrumb */}
                    <nav aria-label="breadcrumb">
                      <ol className="flex gap-2 text-sm text-muted-foreground">
                        <li><a href="#" className="hover:underline">Dashboard</a></li>
                        <li>/</li>
                        <li>Overview</li>
                      </ol>
                    </nav>
                    {/* Main Content */}
                    <div className="p-4 border rounded-lg bg-muted/50">
                      <p className="text-sm text-muted-foreground text-center">
                        Page content sits inside the global chrome and uses cards, tables, and other components.
                      </p>
                    </div>
                    {/* Footer */}
                    <div className="border-t pt-4">
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <a href="#" className="hover:underline">Accessibility</a>
                        <a href="#" className="hover:underline">Privacy</a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Dashboard Blocks */}
            <div>
              <h3 className="text-2xl font-heading font-semibold mb-4">Dashboard Blocks</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Typical learner dashboard composed from cards, badges, and progress bars.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">My Learning</CardTitle>
                      <Button variant="ghost" size="sm">View all</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Dashboard block content with cards, badges, and progress indicators.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Upcoming Activities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Dashboard block content with activity lists and completion tracking.</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Course Cards */}
            <div>
              <h3 className="text-2xl font-heading font-semibold mb-4">Course Cards</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Grid of course tiles used on the dashboard and "My courses" page.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Introduction to Sustainability</CardTitle>
                    <CardDescription>Learn the fundamentals of sustainability in supply chains.</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button variant="outline" size="sm">View certificate</Button>
                  </CardFooter>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Ethical Procurement Essentials</CardTitle>
                    <CardDescription>Understand ethical sourcing and supplier engagement.</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button variant="default" size="sm">Continue learning</Button>
                  </CardFooter>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Modern Slavery in Practice</CardTitle>
                    <CardDescription>Identify and address modern slavery risks in your supply chain.</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button variant="outline" size="sm">View course</Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}

