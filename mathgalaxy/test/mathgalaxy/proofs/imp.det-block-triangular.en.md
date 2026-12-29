# imp.det-block-triangular · implication · draft translation

def.determinant + prop.permutation-sign ⇒ prop.det-block-triangular

Group nonzero terms by permutations within each block

Expand using the permutation formula for the determinant. For a block upper triangular matrix, if a row in the final interval selects a column outside the final interval, the product is zero. Thus a permutation with a potentially nonzero contribution must map the final interval into itself. Since the numbers of rows and columns agree, it uses precisely all columns of that interval. Repeat for the remaining intervals from last to first to conclude that each interval maps to itself. For block lower triangular matrices, work from the first interval onward instead.

> continued in proofs/imp.det-block-triangular.en.2.md
