import { useMemo } from "react";

const useFilterUser = (users = [], selectedRole, statusFilter, searchQuery) => {
    const data = useMemo(
        _ => {
            const filteredUsers = users?.filter(user => {
                const matchesSearch =
                    user.nama_operator.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    user.jabatan.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    (user.nip_nipd && user.nip_nipd.includes(searchQuery)) ||
                    (user.no_hp && user.no_hp.includes(searchQuery));

                const matchesRole = selectedRole === 'Semua' || user.role === selectedRole;
                const matchesStatus = statusFilter === 'Semua' ||
                    (statusFilter === 'Aktif' && user.is_active) ||
                    (statusFilter === 'Dibekukan' && !user.is_active);

                return matchesSearch && matchesRole && matchesStatus;
            });
            return filteredUsers;
        }, [users, selectedRole, statusFilter, searchQuery]
    )
    return data
}
export default useFilterUser;