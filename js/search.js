/**
 * [LabelCheck] v2.2 Engine
 */

const SearchEngine = {
    // Basic filter: Query string + Grade Chip active states
    filterBrands: (brands, query, activeGrades) => {
        let result = brands;

        if (query) {
            const normalizedQuery = query.toLowerCase().replace(/\s+/g, '');
            result = result.filter(b => b.search_keywords.includes(normalizedQuery));
        }

        if (activeGrades && activeGrades.length > 0) {
            result = result.filter(b => activeGrades.includes(b.grade));
        }

        return result;
    },

    // Global Sort: 1. Grade (S->D), 2. name_ko (가->하)
    sortDefault: (brands) => {
        const gradeRank = { S: 1, A: 2, B: 3, C: 4, D: 5 };
        
        return [...brands].sort((a, b) => {
            if (gradeRank[a.grade] !== gradeRank[b.grade]) {
                return gradeRank[a.grade] - gradeRank[b.grade];
            }
            return a.name_ko.localeCompare(b.name_ko);
        });
    },

    // Used exclusively within the "By Grade" explicitly split groups
    sortAlphabetical: (brands) => {
        return [...brands].sort((a, b) => {
            const na = a.name_ko || a.name_en || "";
            const nb = b.name_ko || b.name_en || "";
            return na.localeCompare(nb);
        });
    }
};

window.SearchEngine = SearchEngine;
