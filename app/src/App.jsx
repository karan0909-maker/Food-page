import { useEffect, useState } from "react";
import styled from "styled-components";
import SerchResult from "./components/SerchResult/SerchResult";

export const BASE_URL = "http://localhost:9000";

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filteredData, setFilteredData] = useState(null)

  useEffect(() => {
    const fetchFoodData = async () => {
      try {
        const response = await fetch(BASE_URL);
        const json = await response.json();
        setData(json);
        setLoading(false);
        setFilteredData(json)
      } catch (error) {
        setError("Unable to fetch data");
      }
    };
    fetchFoodData();
  }, []);

  const serchFood = (e) =>{
    const searchValue = e.target.value
    if(searchValue === ""){
      setFilteredData(null)
      return;
    }
    const filter = data?.filter((food) =>
  food.name.toLowerCase().includes(searchValue.toLowerCase())
);

    setFilteredData(filter)
  }

  if (error) return <div>{error}</div>;
  if (loading) return <div>loading...</div>;
  return (
    <>
    <Container>
      <TopContainer>
        <div className="logo">
          <img src="/FoodyZone.svg" alt="logo" />
        </div>
        <div className="search">
          <input onChange={serchFood} placeholder="Search food...." />
        </div>
      </TopContainer>
      <FilterConatiner>
        <Button>All</Button>
        <Button>Breakfast</Button>
        <Button>Lunch</Button>
        <Button>Dinner</Button>
      </FilterConatiner>
    </Container>
      <SerchResult data={filteredData} />
      </>
  );
};

export default App;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;
const TopContainer = styled.section`
  min-height: 140px;
  display: flex;
  justify-content: space-between;
  padding: 16px;
  .search {
    input {
      background-color: transparent;
      border: 1px solid red;
      color: white;
      border-radius: 5px;
      height: 40px;
      font-size: 16px;
      padding: 0 10px;
    }
  }
`;

const FilterConatiner = styled.section`
  display: flex;
  justify-content: center;
  gap: 12px;
  padding-bottom: 40px;
`;
export const Button = styled.button`
  background-color: #ff4343;
  color: white;
  border-radius: 5px;
  padding: 6px 12px;
  border: none;
`;

