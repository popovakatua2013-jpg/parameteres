function calcReputation(likes, dislikes, editedCount, totalCount) {
  if (totalCount === 0) {
    return 0;
  }

  let diff = likes - dislikes;
  let coefficient = (totalCount - editedCount) / totalCount;

  if (dislikes > likes) {
    return diff;
  }

  return diff * coefficient;
}

console.log(calcReputation(10, 3, 2, 10));
console.log(calcReputation(3, 10, 2, 10)); 
console.log(calcReputation(0, 0, 0, 0)); 
