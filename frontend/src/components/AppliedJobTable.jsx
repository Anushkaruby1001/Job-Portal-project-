import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { useSelector } from 'react-redux'
import { Badge } from './ui/badge';

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector(store => store.job);

  return (
    <div>
      <Table>
        <TableCaption>List of Your Applied Jobs</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Job Role</TableHead>
            <TableHead>Company</TableHead>
            <TableHead className='text-right'>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {!allAppliedJobs || allAppliedJobs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center">
                You haven't applied any job yet.
              </TableCell>
            </TableRow>
          ) : (
            allAppliedJobs.map((appliedJob) => {
              const statusColor = {
                rejected: "bg-red-400",
                pending: "bg-gray-400",
                accepted: "bg-green-400"
              }[appliedJob?.status] || "bg-gray-200";

              return (
                <TableRow key={appliedJob._id}>
                  <TableCell>{appliedJob?.createdAt?.split("T")[0] || "—"}</TableCell>
                  <TableCell>{appliedJob?.job?.title || "—"}</TableCell>
                  <TableCell>{appliedJob?.job?.company?.name || "—"}</TableCell>
                  <TableCell className="text-right">
                    <Badge className={statusColor}>
                      {appliedJob?.status?.toUpperCase() || "UNKNOWN"}
                    </Badge>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export default AppliedJobTable
