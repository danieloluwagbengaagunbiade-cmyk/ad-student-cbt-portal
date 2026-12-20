/* MTH 101 advanced practice bank based on the uploaded Mathematical Induction notes.
   Original, non-repeated 100-level practice questions; not verified institutional past questions. */
(function () {
  const advancedMTH101 = [
    ["Which three statements are essential when proving P(n) for every positive integer n by mathematical induction?",["Verify P(1), assume P(k), then prove P(k+1)","Assume P(k+1), verify P(k), then stop","Verify only P(1) and P(2)","Assume the conclusion for every integer"],0],
    ["A student verifies P(1) and proves that P(k) implies P(k+1). What is the justified conclusion?",["P(n) holds for every positive integer n","P(n) holds only for n=1 and n=2","P(k) is false","The result holds for all real numbers"],0],
    ["Suppose 1²+2²+...+n² = n(n+1)(2n+1)/6. Which expression is the correct induction hypothesis?",["1²+2²+...+k² = k(k+1)(2k+1)/6","1²+2²+...+k² = (k+1)(k+2)(2k+3)/6","1²+2²+...+(k+1)² = k(k+1)(2k+1)/6","1+2+...+k = k(k+1)/2"],0],
    ["Given the induction hypothesis for the sum of squares up to k, which term must be added to obtain the sum up to k+1?",["(k+1)²","k²","2(k+1)","(k+2)²"],0],
    ["Which is the correct simplified form of k(k+1)(2k+1)/6 + (k+1)²?",["(k+1)(k+2)(2k+3)/6","(k+1)(k+2)(2k+1)/6","k(k+1)(2k+3)/6","(k+2)(2k+3)/6"],0],
    ["For n=1, the formula n(n+1)(2n+1)/6 gives which value for the sum of squares?",["1","2","3","6"],0],
    ["Which algebraic identity is being established by the induction example on the first page?",["(ab)ⁿ = aⁿbⁿ","(a+b)ⁿ = aⁿ+bⁿ","aⁿb = abⁿ","(ab)ⁿ = abⁿ"],0],
    ["If (ab)ᵏ = aᵏbᵏ, what is the key transformation in the induction step for exponent k+1?",["(ab)ᵏ(ab) = aᵏbᵏab","(ab)ᵏ+(ab) = aᵏ+bᵏ","(ab)ᵏ/(ab) = aᵏbᵏ","(ab)ᵏ = aᵏ+bᵏ"],0],
    ["For nonzero a and b, evaluate (a²b³)² using laws of indices.",["a⁴b⁶","a⁴b⁵","a²b⁶","a⁶b⁶"],0],
    ["Which statement is equivalent to (ab)ⁿ = aⁿbⁿ for positive integer n?",["The nth power of a product equals the product of the nth powers","The power of a product is the sum of its factors","The nth power of a product equals a+b multiplied by n","The identity holds only when a=b"],0],
    ["The sum 1+3+5+...+(2n−1) is claimed to equal n². What is the first term that must be added when moving from n=k to n=k+1?",["2k+1","2k−1","2k+2","2k+3"],0],
    ["If the sum of the first k odd positive integers is k², which expression represents the next partial sum?",["k²+(2k+1)","k²+(2k−1)","(k+1)²+(2k+1)","k²+2k−1"],0],
    ["Which factorisation confirms the induction step for the sum of the first n odd numbers?",["k²+2k+1=(k+1)²","k²+2k+1=k(k+1)","k²+2k+1=(k+2)²","k²+2k+1=k²+1"],0],
    ["A proof of 1+3+...+(2n−1)=n² checks n=1. What are the two sides at this base case?",["1 and 1","1 and 2","2 and 1","0 and 1"],0],
    ["According to the notes, the expression to be proved in the fourth example is the sum of which terms?",["r²(r+1) for r from 1 to n","r(r+1) for r from 0 to n","r²+r for r from 1 to n−1","2r+1 for r from 1 to n"],0],
    ["For n=1, evaluate the left-hand side of Σ r²(r+1) from r=1 to n.",["2","1","3","4"],0],
    ["When extending Σ from r=1 to k to r=1 to k+1 for the expression r²(r+1), what new term appears?",["(k+1)²(k+2)","(k+1)(k+2)²","k²(k+2)","(k+2)²(k+3)"],0],
    ["Which expression is the formula stated in the notes for Σ r²(r+1), r=1 to n?",["n(n+1)(n+2)(3n+1)/12","n(n+1)(2n+1)/6","n²(n+1)²/4","n(n+1)(n+2)/6"],0],
    ["Substituting n=1 into n(n+1)(n+2)(3n+1)/12 gives:",["2","1","3","4"],0],
    ["Which of the following is the correct meaning of '8ⁿ−7n+6 is divisible by 7'?",["There is an integer m such that 8ⁿ−7n+6=7m","8ⁿ−7n+6 is equal to 7 for every n","8ⁿ−7n+6 is divisible by n","The expression is always prime"],0],
    ["For the divisibility proof, if 8ᵏ−7k+6=7m, which expression correctly replaces 8ᵏ?",["7m+7k−6","7m−7k+6","7m+7k+6","7m−7k−6"],0],
    ["Using 8ᵏ=7m+7k−6, simplify 8·8ᵏ−7(k+1)+6.",["7(8m+7k−7)","7(8m+7k+7)","8m+7k−7","7(8m−k−7)"],0],
    ["Why does expressing 8ᵏ⁺¹−7(k+1)+6 as 7 times an integer complete the divisibility induction step?",["It shows the expression is a multiple of 7 at k+1","It proves the expression equals zero","It shows k+1 is divisible by 7","It proves 8ᵏ⁺¹ is prime"],0],
    ["Which is the correct base-case value of 8ⁿ−7n+6 when n=1?",["7","1","8","14"],0],
    ["For positive integer n, which statement is to be proved in the factorisation example?",["xⁿ−yⁿ has x−y as a factor","xⁿ+yⁿ has x−y as a factor for all n","xⁿ−yⁿ equals x−y","xⁿ/yⁿ has x−y as a factor"],0],
    ["Assume xᵏ−yᵏ=(x−y)Q for some expression Q. Which rearrangement is useful for proving the case k+1?",["xᵏ⁺¹−yᵏ⁺¹ = x(xᵏ−yᵏ)+yᵏ(x−y)","xᵏ⁺¹−yᵏ⁺¹ = xᵏ−yᵏ−(x−y)","xᵏ⁺¹−yᵏ⁺¹ = (x+y)(xᵏ−yᵏ)","xᵏ⁺¹−yᵏ⁺¹ = xᵏ+yᵏ"],0],
    ["If x−y divides xᵏ−yᵏ, why does it also divide x(xᵏ−yᵏ)+yᵏ(x−y)?",["Both terms contain x−y as a factor","The two terms are always equal","x and y must both be zero","Every polynomial is divisible by x−y"],0],
    ["Which condition is used in the base case for xⁿ−yⁿ having x−y as a factor?",["n=1, giving x−y itself","n=0, giving x+y","n=2, giving x²+y²","x=y"],0],
    ["Which statement about mathematical induction is logically correct?",["The induction hypothesis is assumed temporarily for an arbitrary positive integer k","The induction hypothesis is the final conclusion and needs no proof","The inductive step replaces the base case","Checking several examples proves a statement for all positive integers"],0],
    ["A student proves P(k) implies P(k+2) but verifies only P(1). What is missing to establish the result for all positive integers?",["A base case for the other parity, such as P(2)","A proof that k is negative","A second induction hypothesis for real numbers","Nothing; P(1) alone covers every integer"],0]
  ];
  courseBanks["MTH 101"] = advancedMTH101.map(([q,o,a]) => ({q,o,a}));
})();
