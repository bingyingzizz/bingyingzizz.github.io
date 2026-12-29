# imp.rref-unique · implication · draft translation

Scan the columns from left to right. If the current column is zero in all rows not yet chosen as pivot rows, skip it. Otherwise exchange a row containing a nonzero entry in that column with the first unchosen row, divide by that nonzero entry, and use this row to eliminate the other entries in the column. The new pivot row is zero in all preceding columns, so those columns are unaffected. At most one pivot is chosen in each column; when the process terminates, all unchosen rows are zero, and the resulting matrix $R$ meets the definition of reduced row echelon form.

> continued in proofs/imp.rref-unique.en.3.md
