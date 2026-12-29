# imp.echelon-row-basis · implication · draft translation

prop.elementary-action + def.row-echelon-form + def.row-space ⇒ prop.echelon-row-basis

Rule out nontrivial relations using the leftmost pivot

Over the field $K$, each elementary row operation replaces rows with linear combinations of the original rows. Invertibility of the elementary matrices gives the reverse expressions, so the row space is unchanged. Removing zero rows does not affect the span. If there is a nontrivial linear relation among the nonzero rows, take its first row with nonzero coefficient. In that row's pivot column, all rows below it are zero and all rows above it have zero coefficient; the remaining product is nonzero, a contradiction. If every row is zero, the empty set is a basis of the zero space.

[Chinese original](./imp.echelon-row-basis.md)
