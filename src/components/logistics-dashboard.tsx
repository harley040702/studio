'use client';
import { useState } from 'react';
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

export default function LogisticsDashboard() {
  const [additionalRows, setAdditionalRows] = useState([
    { description: '', qty: '', remarks: '' },
  ]);

  const addRow = () => {
    setAdditionalRows([
      ...additionalRows,
      { description: '', qty: '', remarks: '' },
    ]);
  };

  const removeRow = (index: number) => {
    const rows = [...additionalRows];
    rows.splice(index, 1);
    setAdditionalRows(rows);
  };

  const handleRowChange = (index: number, field: string, value: string) => {
    const rows = [...additionalRows];
    (rows[index] as any)[field] = value;
    setAdditionalRows(rows);
  };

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
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project">Project</Label>
                  <Input id="project" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <Input id="destination" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <div className="relative">
                      <Input id="date" placeholder="mm/dd/yyyy" />
                      <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                     <div className="relative">
                      <Input id="time" placeholder="--:--" />
                      <Clock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose</Label>
                  <Select>
                    <SelectTrigger id="purpose">
                      <SelectValue placeholder="Select purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="delivery">Delivery</SelectItem>
                      <SelectItem value="pickup">Pickup</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Additional Details</Label>
                  <div className="space-y-2">
                    <div className="grid grid-cols-[1fr_100px_1fr_auto] gap-2 text-xs text-muted-foreground">
                      <span>Description</span>
                      <span>Quantity</span>
                      <span>Remarks</span>
                      <span/>
                    </div>
                    {additionalRows.map((row, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-[1fr_100px_1fr_auto] items-center gap-2"
                      >
                        <Input
                          placeholder="Description"
                          value={row.description}
                          onChange={(e) => handleRowChange(index, 'description', e.target.value)}
                        />
                        <Input
                          placeholder="Qty"
                          type="number"
                          value={row.qty}
                          onChange={(e) => handleRowChange(index, 'qty', e.target.value)}
                        />
                        <Input
                          placeholder="Remarks"
                          value={row.remarks}
                          onChange={(e) => handleRowChange(index, 'remarks', e.target.value)}
                        />
                        {additionalRows.length > 1 && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeRow(index)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={addRow}
                    className="mt-2"
                  >
                    + Add Row
                  </Button>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicle">Vehicle</Label>
                  <Select>
                    <SelectTrigger id="vehicle">
                      <SelectValue placeholder="Select vehicle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="truck-1">Truck 1</SelectItem>
                      <SelectItem value="van-1">Van 1</SelectItem>
                      <SelectItem value="cargo-ship-1">
                        Cargo Ship 1
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">Book Appointment</Button>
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
              selected={new Date('2025-09-08')}
              className="rounded-md border"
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
