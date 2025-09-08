'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { X, CalendarIcon, Clock } from 'lucide-react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

const additionalDetailSchema = z.object({
  description: z.string().min(1, 'Description is required'),
  qty: z.coerce.number().min(1, 'Quantity must be at least 1'),
  remarks: z.string().optional(),
});

const logisticsFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  project: z.string().min(1, 'Project is required'),
  destination: z.string().min(1, 'Destination is required'),
  date: z.date({ required_error: 'A date is required.' }),
  time: z.string().regex(/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:mm)'),
  purpose: z.string().min(1, 'Purpose is required'),
  additionalDetails: z.array(additionalDetailSchema).min(1, 'At least one detail item is required'),
  vehicle: z.string().min(1, 'Vehicle is required'),
});

type LogisticsFormValues = z.infer<typeof logisticsFormSchema>;

export default function LogisticsDashboard() {
  const { toast } = useToast();
  const form = useForm<LogisticsFormValues>({
    resolver: zodResolver(logisticsFormSchema),
    defaultValues: {
      name: '',
      project: '',
      destination: '',
      time: '',
      purpose: '',
      additionalDetails: [{ description: '', qty: 1, remarks: '' }],
      vehicle: '',
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'additionalDetails',
  });

  function onSubmit(data: LogisticsFormValues) {
    console.log(data);
    toast({
      title: 'Booking Submitted!',
      description: 'Your logistics appointment has been successfully requested.',
    });
    form.reset();
  }

  const watchedDate = form.watch('date');

  return (
    <div className="grid flex-1 items-start gap-4 lg:grid-cols-3 lg:gap-8">
      <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center gap-4">
              <Button variant="default" className="bg-primary hover:bg-primary/90">Calendar View</Button>
              <Button variant="secondary">Manage Requests</Button>
            </div>
          </CardHeader>
          <CardContent>
            <Card>
              <CardHeader>
                <CardTitle className="text-primary">
                  Book a Logistics Appointment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="project"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Project</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="destination"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Destination</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>Date</FormLabel>
                            <Popover>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button
                                    variant={'outline'}
                                    className={cn(
                                      'w-full justify-start text-left font-normal',
                                      !field.value && 'text-muted-foreground'
                                    )}
                                  >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {field.value ? (
                                      format(field.value, 'PPP')
                                    ) : (
                                      <span>Pick a date</span>
                                    )}
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  disabled={(date) =>
                                    date < new Date(new Date().setHours(0,0,0,0))
                                  }
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="time"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Time</FormLabel>
                             <div className="relative">
                              <FormControl>
                                <Input placeholder="HH:mm" {...field} />
                              </FormControl>
                              <Clock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                     <FormField
                      control={form.control}
                      name="purpose"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Purpose</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select purpose" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="delivery">Delivery</SelectItem>
                              <SelectItem value="pickup">Pickup</SelectItem>
                              <SelectItem value="maintenance">Maintenance</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="space-y-2">
                       <Label>Additional Details</Label>
                        <div className="space-y-2">
                          <div className="grid grid-cols-[1fr_100px_1fr_auto] gap-2 text-xs text-muted-foreground">
                            <span>Description</span>
                            <span>Quantity</span>
                            <span>Remarks</span>
                            <span/>
                          </div>
                          {fields.map((item, index) => (
                            <div key={item.id} className="grid grid-cols-[1fr_100px_1fr_auto] items-start gap-2">
                               <FormField
                                control={form.control}
                                name={`additionalDetails.${index}.description`}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormControl>
                                      <Input placeholder="Description" {...field} />
                                    </FormControl>
                                    <FormMessage/>
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={form.control}
                                name={`additionalDetails.${index}.qty`}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormControl>
                                      <Input placeholder="Qty" type="number" {...field} />
                                    </FormControl>
                                    <FormMessage/>
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={form.control}
                                name={`additionalDetails.${index}.remarks`}
                                render={({ field }) => (
                                  <FormItem>
                                    <FormControl>
                                      <Input placeholder="Remarks" {...field} />
                                    </FormControl>
                                    <FormMessage/>
                                  </FormItem>
                                )}
                              />
                              {fields.length > 1 && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => remove(index)}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          ))}
                        </div>
                         <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => append({ description: '', qty: 1, remarks: '' })}
                          className="mt-2"
                        >
                          + Add Row
                        </Button>
                        <FormMessage>{form.formState.errors.additionalDetails?.message}</FormMessage>
                    </div>

                    <FormField
                      control={form.control}
                      name="vehicle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Vehicle</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select vehicle" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="truck-1">Truck 1</SelectItem>
                              <SelectItem value="van-1">Van 1</SelectItem>
                              <SelectItem value="cargo-ship-1">
                                Cargo Ship 1
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90">Book Appointment</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
      <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-primary">Vehicle Booking Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={watchedDate}
              onSelect={(date) => form.setValue('date', date as Date, { shouldValidate: true })}
              className="rounded-md border"
              disabled={(date) =>
                date < new Date(new Date().setHours(0,0,0,0))
              }
              classNames={{
                month: 'space-y-4 p-3',
                head_cell: 'w-12 font-normal text-sm',
                cell: 'h-12 w-12 text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20',
              }}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
