# imp.cardinal-comparable-wellordering · implication (derived) · draft translation

Suppose the cardinalities of any two sets are comparable. Given a set $A$, use `thm.hartogs` to choose an ordinal that does not inject into $A$, denoted $\aleph(A)$. By comparability, only an injection $j:A\to\aleph(A)$ is possible. Define $x\preceq y$ if and only if $j(x)=j(y)$ or $j(x)\in j(y)$. Injectivity and the fact that membership on $\aleph(A)$ is a strict total order imply that this gives a total order on $A$. The image of any nonempty subset has a least element in $\aleph(A)$; its unique preimage is the least element of the subset. Thus $A$ is well-orderable. This argument does not use the axiom of choice.

[Chinese original](./imp.cardinal-comparable-wellordering.md)
