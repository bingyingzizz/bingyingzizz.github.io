# imp.free-product-universal · implication · draft translation

**Group operations.** Denote the reduced form by $R(w)$. Any segment of a concatenated word may be reduced first, so
$$R(R(xy)z)=R(xyz)=R(xR(yz)).$$
This proves associativity. Concatenation with the empty word leaves a word unchanged. Concatenating a word with the word obtained by reversing and inverting its letters, in either order, allows successive cancellation from the middle outward. Thus all axioms in `def.group` hold. Combining two letters from one factor is precisely multiplication in that factor, so $i_A,i_B$ preserve multiplication, and distinct elements have distinct reduced words.

> continued in proofs/imp.free-product-universal.en.4.md
