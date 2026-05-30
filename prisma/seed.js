const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const challenges = [
  { title: 'Two Sum', description: 'Return indices of the two numbers that add up to a target.', difficulty: 'easy' },
  { title: 'Reverse a String', description: 'Reverse the characters of a given string in place.', difficulty: 'easy' },
  { title: 'Valid Palindrome', description: 'Check whether a string reads the same forwards and backwards.', difficulty: 'easy' },
  { title: 'FizzBuzz', description: 'Print numbers 1..n with Fizz/Buzz substitution rules.', difficulty: 'easy' },
  { title: 'Merge Two Sorted Lists', description: 'Merge two sorted linked lists into one sorted list.', difficulty: 'medium' },
  { title: 'Valid Parentheses', description: 'Determine if the input string of brackets is valid.', difficulty: 'medium' },
  { title: 'Group Anagrams', description: 'Group an array of strings into anagram buckets.', difficulty: 'medium' },
  { title: 'Binary Search', description: 'Implement binary search over a sorted array.', difficulty: 'medium' },
  { title: 'Longest Substring Without Repeating Characters', description: 'Find the length of the longest substring without repeats.', difficulty: 'hard' },
  { title: 'LRU Cache', description: 'Design and implement a Least Recently Used cache.', difficulty: 'hard' },
];

async function main() {
  console.log('Seeding challenges...');
  for (const challenge of challenges) {
    await prisma.challenge.create({ data: challenge });
  }
  console.log(`Seeded ${challenges.length} challenges.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
