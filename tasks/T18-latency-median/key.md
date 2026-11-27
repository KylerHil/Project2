## Median for an even number of samples

When an endpoint has an even number of included samples, `medianMs` is the lower of the two middle durations once the durations are sorted in ascending order. The two middle values are never averaged or interpolated. For example, included durations of 12, 30, 41 and 90 ms give a `medianMs` of 30, and two durations of 8 and 15 ms give 8. The reported median is therefore always a duration that was actually measured.
