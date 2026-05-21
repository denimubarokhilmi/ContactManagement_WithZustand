const ar = [
  {
    name: "deni",
  },
  {
    name: "belek",
  },
];

const filters = ar.filter((el) => {
  if (el) {
    return el.name.includes("d");
  }
});
console.log(filters);
