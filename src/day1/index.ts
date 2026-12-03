import { Day } from "../day";

class Day1 extends Day {

    constructor(){
        super(1);
    }

    solveForPartOne(input: string): string {
        // three most common i.d
        // we can keep a map of the count 
        // take the input and then turn that into integers
        const step1 = input.split('\n');

        const counter: Record<string, number> = {};

        step1.forEach(step => {
            const count = counter[step] || 0;
            counter[step] = count + 1;
        })

        // now i have a count of the occurrences
        // i have to find the top three occurrences

        const countToNumber: Record<number, number[]> = {};

        const seenNumbers: Set<number> = new Set();

        for (const [key, value] of Object.entries(counter)) {

            seenNumbers.add(value);
            countToNumber[value] = countToNumber[value] || [];
            countToNumber[value].push(Number(key));
        }


        const sortedNums = [...seenNumbers].sort((a, b) => b - a); // [1, 2, 5, 10]

        // we only really need three of them right AT MOST
        
        let numbers:number[] = [];

        for (let i = 0; i < 3; i++) {
            let currentCount = sortedNums[i];
            let numbersWithThatCount = countToNumber[currentCount];
            
            numbers = [...numbers, ...numbersWithThatCount];

            if(numbers.length > 3) {
                break;
            }
        }

        let number = 1;

        for (let i = 0; i < 3; i++) {
            number *= numbers[i];
        }


        return String(number);
    }

    solveForPartTwo(input: string): string {
        // three most common i.d
        // we can keep a map of the count 
        // take the input and then turn that into integers
        const step1 = input.split('\n');

        const counter: Record<string, number> = {};

        step1.forEach(step => {
            const count = counter[step] || 0;
            counter[step] = count + 1;
        })

        // now i have a count of the occurrences
        // i have to find the top three occurrences

        const countToNumber: Record<number, number[]> = {};

        const seenNumbers: Set<number> = new Set();

        for (const [key, value] of Object.entries(counter)) {

            seenNumbers.add(value);
            countToNumber[value] = countToNumber[value] || [];
            countToNumber[value].push(Number(key));
        }


        const sortedNums = [...seenNumbers].sort((a, b) => a - b); // [1, 2, 5, 10]

        // we only really need three of them right AT MOST
        
        let numbers:number[] = [];

        for (let i = 0; i < 3; i++) {
            let currentCount = sortedNums[i];
            let numbersWithThatCount = countToNumber[currentCount];
            
            numbers = [...numbers, ...numbersWithThatCount];

            if(numbers.length > 3) {
                break;
            }
        }

        let number = 1;

        for (let i = 0; i < 3; i++) {
            number *= numbers[i];
        }


        return String(number);
    }
}

export default new Day1;