import { useEffect } from 'react';
import axios from 'axios';
import { COMPANY_API_END_POINT } from '@/utils/constant';
import { useDispatch } from 'react-redux';
import { setSingleCompany } from '@/redux/companySlice';

const useGetCompanyById = (companyId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchSingleCompany = async () => {
      try {
        const res = await axios.get(`${COMPANY_API_END_POINT}/get/${companyId}`, {
          withCredentials: true
        });

        console.log("API Response:", res.data);

        if (res.data.success) {
          dispatch(setSingleCompany(res.data.company)); // ✅ this line is the key
        } else {
          console.warn(" Company not found in API response");
        }
      } catch (error) {
        console.error("Error fetching company:", error);
      }
    };

    fetchSingleCompany();
  }, [dispatch, companyId]);
};

export default useGetCompanyById;
