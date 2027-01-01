# addition and multiplication of matrices　`def.matrix-operations`
English entry · root `../`
[in graph](../#n=def.matrix-operations)　·　[Chinese page (authoritative)](./def.matrix-operations.md)

**Multiplication:** let $A \in M_{m \times n}(K)$ and $B \in M_{n \times p}(K)$. Define $AB \in M_{m \times p}(K)$ by

$$(AB)_{ij} := \sum_{k=1}^{n} a_{ik} b_{kj}$$

(The number of columns of $A$ must equal the number of rows of $B$; otherwise the product is undefined.)

Zero rows or columns are allowed, and entrywise operations are uniquely determined on an empty index set. If the intermediate dimension $n=0$, the empty sum in the formula above is the zero element of $K$. The unique $0\times0$ empty matrix $I_0$ acts under matrix multiplication as the identity matrix of the zero-dimensional object.

> continued in nodes/def.matrix-operations.en.3.md
