# addition and multiplication of matrices　`def.matrix-operations`
English entry · root `../`
[in graph](../#n=def.matrix-operations)　·　[Chinese page (authoritative)](./def.matrix-operations.md)

**Multiplication:** let $A \in M_{m \times n}(K)$ and $B \in M_{n \times p}(K)$. Define $AB \in M_{m \times p}(K)$ by

$$(AB)_{ij} := \sum_{k=1}^{n} a_{ik} b_{kj}$$

(The number of columns of $A$ must equal the number of rows of $B$; otherwise the product is undefined.)

## Notes · **reviewed**
The product $AB$ has its column $j$ obtained by multiplying $A$ by the column of $B$ at position $j$. Over a field, this corresponds to composition of linear maps; see `thm.matrix-linear-map`.

> continued in nodes/def.matrix-operations.en.3.md
