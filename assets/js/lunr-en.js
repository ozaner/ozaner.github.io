var idx = lunr(function () {
  this.field('title')
  this.field('excerpt')
  this.field('categories')
  this.field('tags')
  this.ref('id')

  
  
    
    
      this.add({
          title: " ",
          excerpt: "Coursework Here you’ll find homework, papers, and rough notes on topics from my undergraduate classes. You’ll also find notes that...",
          categories: [],
          tags: [],
          id: 0
      })
      
    
      this.add({
          title: "Drag Force",
          excerpt: "General Info The drag force, or fluid friction, is a force that opposes the motion of an object through a...",
          categories: [],
          tags: ["physics"],
          id: 1
      })
      
    
      this.add({
          title: "Intro Probability Notes Ch. 2",
          excerpt: "Sample Spaces and Events When considering an experiment or real world phenomena whose definite outcome is not known but whose...",
          categories: ["posts"],
          tags: ["math","probability-theory"],
          id: 2
      })
      
    
      this.add({
          title: "Intro Probability Notes Ch. 3",
          excerpt: "Conditional Probabilities Conditional probabilities arise when we have partial information about an experiment. That is, given that an event $F$...",
          categories: ["posts"],
          tags: ["math","probability-theory"],
          id: 3
      })
      
    
      this.add({
          title: "Miscellaneous Probability Problems",
          excerpt: "Chapter 1 - Combinatorics Problem 20 Question: A person has $8$ friends but will only invite $5$ to a party....",
          categories: ["posts"],
          tags: ["math","probability-theory","combinatorics"],
          id: 4
      })
      
    
      this.add({
          title: "The Basic Principle of Counting",
          excerpt: "Statement The basic principle of counting is a combinatorial, and ultimately set-theoretic, statement regarding the number of outcomes two events...",
          categories: ["posts"],
          tags: ["math","set-theory","probability-theory","combinatorics"],
          id: 5
      })
      
    
      this.add({
          title: "Contraction Maps",
          excerpt: "Definition A contraction map on a metric space $(X,d)$ is a function $T:X\\to X$ such that: \\[(\\exists k\\in[0,1))(\\forall x,y\\in X)\\,\\,d(T(x),T(y))\\le...",
          categories: [],
          tags: ["math","analysis"],
          id: 6
      })
      
    
      this.add({
          title: "Linear ODEs",
          excerpt: "Definition An $n$th order linear differential equation (LDE) is an ODE1 that can be expressed as a linear combination of...",
          categories: ["posts"],
          tags: ["math","analysis","differential-equations"],
          id: 7
      })
      
    
  
    
    
      this.add({
          title: " ",
          excerpt: "Selected Projects qRNG: A Quantum Random Number Generator A python API for generating random numbers using IBM’s publicly available quantum...",
          categories: [],
          tags: [],
          id: 8
      })
      
    
      this.add({
          title: "Playing Atari Pong with Reinforcement Learning",
          excerpt: "Background In 2013 the relatively new AI startup DeepMind released their paper Playing Atari with Deep Reinforcement Learning detailing an...",
          categories: [],
          tags: ["computer-science","artificial-intelligence","projects"],
          id: 9
      })
      
    
  
    
    
      this.add({
          title: "Understanding Euler's Formula",
          excerpt: "\n",
          categories: [],
          tags: ["math","analysis"],
          id: 10
      })
      
    
      this.add({
          title: "Applications of Euler's Formula",
          excerpt: "\n",
          categories: [],
          tags: ["math","analysis"],
          id: 11
      })
      
    
      this.add({
          title: "Binary Prefixes",
          excerpt: "\n",
          categories: [],
          tags: ["computer-science"],
          id: 12
      })
      
    
      this.add({
          title: "Breast Cancer Classification",
          excerpt: "Background The goal of this project was to implement a neural network from scratch and to train it on a...",
          categories: ["posts"],
          tags: ["computer-science","artificial-intelligence","projects"],
          id: 13
      })
      
    
      this.add({
          title: "Compression, Images, and FileToPNG",
          excerpt: "What is FileToPNG? FileToPNG is a tool I wrote in Java that converts the raw binary representation of any file...",
          categories: ["posts"],
          tags: ["computer-science","projects"],
          id: 14
      })
      
    
      this.add({
          title: "Kinematics",
          excerpt: "$\\renewcommand{\\vec}[1]{\\mathbf{#1}}$ Kinematics describes the motion of objects through space over time. That is to say, it allows us to predict...",
          categories: ["posts"],
          tags: ["physics"],
          id: 15
      })
      
    
      this.add({
          title: "Fractional Derivatives",
          excerpt: "\n",
          categories: [],
          tags: ["math","analysis"],
          id: 16
      })
      
    
      this.add({
          title: "On the Grounding of Ideas",
          excerpt: "Poorly Defined Concepts What is jealousy? What is a cat? What does it mean to be free? What are you?...",
          categories: ["posts"],
          tags: ["philosophy"],
          id: 17
      })
      
    
      this.add({
          title: "The Dottie Number",
          excerpt: "The Dottie number, which I will denote as $\\textbf{d}$, is the only real solution to the equation: $\\cos x =...",
          categories: ["posts"],
          tags: ["math","analysis"],
          id: 18
      })
      
    
      this.add({
          title: "Superfactorial and Hyperfactorial",
          excerpt: "Variants of Factorial Factorial Recall that the factorial function $n!$ is the product of the first $n$ natural numbers: \\[n!=\\prod_{k=1}^{n}k=1\\times2\\times3\\times\\cdots\\times...",
          categories: ["posts","notes"],
          tags: ["math","analysis"],
          id: 19
      })
      
    
      this.add({
          title: "$n$-Tuples",
          excerpt: "Definition $1$-tuples By convention, we define a $1$-tuple to simply be a set. This definition fits in nicely with the...",
          categories: ["posts"],
          tags: ["math","set-theory"],
          id: 20
      })
      
    
      this.add({
          title: "When $\\pi$ doesn't equal 3.14...",
          excerpt: "\n",
          categories: [],
          tags: ["math","analysis"],
          id: 21
      })
      
    
      this.add({
          title: "Expressing Boolean Logic with Matrices",
          excerpt: "At it’s lowest levels, computation is usually formulated in boolean logic which, in turn, makes use of logical connectives like...",
          categories: ["posts"],
          tags: ["math","linear-algebra","logic"],
          id: 22
      })
      
    
      this.add({
          title: "Iverson Bracket",
          excerpt: "The Iverson bracket, denoted $[P]$, is a “function” that evaluates to $1$ if the given proposition $P$ is true and...",
          categories: ["posts"],
          tags: ["math","logic","set-theory"],
          id: 23
      })
      
    
      this.add({
          title: "Arguments",
          excerpt: "An argument is a list of statements in some natural language (e.g. English) that are either true or false. The...",
          categories: ["posts"],
          tags: ["philosophy","logic"],
          id: 24
      })
      
    
      this.add({
          title: "Sequential Search",
          excerpt: "Sequential search, or linear search, is a search algorithm implemented on lists. It is one of the most intuitive (some...",
          categories: ["posts"],
          tags: ["computer-science","algorithms"],
          id: 25
      })
      
    
      this.add({
          title: "Cartesian Product",
          excerpt: "Definition The Cartesian product $\\times$ is an operation on two sets, call them $A$ and $B$, that returns the set...",
          categories: ["posts"],
          tags: ["math","set-theory"],
          id: 26
      })
      
    
      this.add({
          title: "On Singer's \"All Animals are Equal\"",
          excerpt: "What follows are my notes on Peter Singer’s “All Animals are Equal”. Each section/response is preceded by the paragraph of...",
          categories: ["posts"],
          tags: ["philosophy"],
          id: 27
      })
      
    
      this.add({
          title: "On the Chinese Room Argument",
          excerpt: "John Searle’s Chinese room argument is a staple of popular philosophy and, in particular, the philosophy of artificial intelligence. Laid...",
          categories: ["posts"],
          tags: ["philosophy","artificial-intelligence"],
          id: 28
      })
      
    
      this.add({
          title: "Relations",
          excerpt: "Relations are mathematical objects used to encode $n$-way relationships between elements of the same or different sets (e.g. there is...",
          categories: ["posts"],
          tags: ["math","set-theory"],
          id: 29
      })
      
    
      this.add({
          title: "Separable Differential Equations",
          excerpt: "Definition A first order differential equation is called separable if the derivative of $y$ can be expressed as the product...",
          categories: ["posts"],
          tags: ["math","analysis","differential-equations"],
          id: 30
      })
      
    
      this.add({
          title: "Autonomous Differential Equations",
          excerpt: "Definition An ODE is called autonomous if it is independent of it’s independent variable $t$. This is to say an...",
          categories: ["posts"],
          tags: ["math","analysis","differential-equations"],
          id: 31
      })
      
    
      this.add({
          title: "Permutations",
          excerpt: "Definition A permutation on a set $S$ is a bijective function $\\sigma$ from $S$ to itself: \\[\\sigma:S\\xrightarrow{\\small\\rm Bijective} S\\] This,...",
          categories: ["posts"],
          tags: ["math","combinatorics"],
          id: 32
      })
      
    
      this.add({
          title: "The Inclusion-Exclusion Principle",
          excerpt: "The inclusion-exclusion principle is usually introduced as a way to compute the cardinalities/probabilities of a union of sets/events. However, instead...",
          categories: ["posts"],
          tags: ["math","set-theory","probability-theory"],
          id: 33
      })
      
    
      this.add({
          title: "Combinations & Binomial Coefficients",
          excerpt: "Combinations A $k$-combination of a set $S$ is a set $A$ such that: \\[A\\subseteq S,\\,\\,\\,|A|=k\\] As we can see, combinations...",
          categories: ["posts"],
          tags: ["math","combinatorics"],
          id: 34
      })
      
    
  
});

console.log( jQuery.type(idx) );

var store = [
  
    
    
    
      
      {
        "title": " ",
        "url": "https://ozaner.github.io/coursework/index.html",
        "excerpt": "Coursework Here you’ll find homework, papers, and rough notes on topics from my undergraduate classes. You’ll also find notes that...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Drag Force",
        "url": "https://ozaner.github.io/drag-force/",
        "excerpt": "General Info The drag force, or fluid friction, is a force that opposes the motion of an object through a...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Intro Probability Notes Ch. 2",
        "url": "https://ozaner.github.io/prob-notes-2/",
        "excerpt": "Sample Spaces and Events When considering an experiment or real world phenomena whose definite outcome is not known but whose...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Intro Probability Notes Ch. 3",
        "url": "https://ozaner.github.io/prob-notes-3/",
        "excerpt": "Conditional Probabilities Conditional probabilities arise when we have partial information about an experiment. That is, given that an event $F$...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Miscellaneous Probability Problems",
        "url": "https://ozaner.github.io/probability-problems/",
        "excerpt": "Chapter 1 - Combinatorics Problem 20 Question: A person has $8$ friends but will only invite $5$ to a party....",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "The Basic Principle of Counting",
        "url": "https://ozaner.github.io/principle-of-counting/",
        "excerpt": "Statement The basic principle of counting is a combinatorial, and ultimately set-theoretic, statement regarding the number of outcomes two events...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Contraction Maps",
        "url": "https://ozaner.github.io/contraction-maps/",
        "excerpt": "Definition A contraction map on a metric space $(X,d)$ is a function $T:X\\to X$ such that: \\[(\\exists k\\in[0,1))(\\forall x,y\\in X)\\,\\,d(T(x),T(y))\\le...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Linear ODEs",
        "url": "https://ozaner.github.io/linear-ODEs/",
        "excerpt": "Definition An $n$th order linear differential equation (LDE) is an ODE1 that can be expressed as a linear combination of...",
        "teaser":
          
            null
          
      },
    
  
    
    
    
      
      {
        "title": " ",
        "url": "https://ozaner.github.io/portfolio/index.html",
        "excerpt": "Selected Projects qRNG: A Quantum Random Number Generator A python API for generating random numbers using IBM’s publicly available quantum...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Playing Atari Pong with Reinforcement Learning",
        "url": "https://ozaner.github.io/reinforcement-learning-pong/",
        "excerpt": "Background In 2013 the relatively new AI startup DeepMind released their paper Playing Atari with Deep Reinforcement Learning detailing an...",
        "teaser":
          
            null
          
      },
    
  
    
    
    
      
      {
        "title": "Understanding Euler's Formula",
        "url": "https://ozaner.github.io/understanding-eulers-formula/",
        "excerpt": "\n",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Applications of Euler's Formula",
        "url": "https://ozaner.github.io/applications-eulers-formula/",
        "excerpt": "\n",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Binary Prefixes",
        "url": "https://ozaner.github.io/binary-prefixes/",
        "excerpt": "\n",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Breast Cancer Classification",
        "url": "https://ozaner.github.io/breast-cancer-classification/",
        "excerpt": "Background The goal of this project was to implement a neural network from scratch and to train it on a...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Compression, Images, and FileToPNG",
        "url": "https://ozaner.github.io/filetopng/",
        "excerpt": "What is FileToPNG? FileToPNG is a tool I wrote in Java that converts the raw binary representation of any file...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Kinematics",
        "url": "https://ozaner.github.io/kinematics/",
        "excerpt": "$\\renewcommand{\\vec}[1]{\\mathbf{#1}}$ Kinematics describes the motion of objects through space over time. That is to say, it allows us to predict...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Fractional Derivatives",
        "url": "https://ozaner.github.io/fractional-derivatives/",
        "excerpt": "\n",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "On the Grounding of Ideas",
        "url": "https://ozaner.github.io/grounding-ideas/",
        "excerpt": "Poorly Defined Concepts What is jealousy? What is a cat? What does it mean to be free? What are you?...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "The Dottie Number",
        "url": "https://ozaner.github.io/dottie-number/",
        "excerpt": "The Dottie number, which I will denote as $\\textbf{d}$, is the only real solution to the equation: $\\cos x =...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Superfactorial and Hyperfactorial",
        "url": "https://ozaner.github.io/superfactorial-and-hyperfactorial/",
        "excerpt": "Variants of Factorial Factorial Recall that the factorial function $n!$ is the product of the first $n$ natural numbers: \\[n!=\\prod_{k=1}^{n}k=1\\times2\\times3\\times\\cdots\\times...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "$n$-Tuples",
        "url": "https://ozaner.github.io/n-tuples/",
        "excerpt": "Definition $1$-tuples By convention, we define a $1$-tuple to simply be a set. This definition fits in nicely with the...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "When $\\pi$ doesn't equal 3.14...",
        "url": "https://ozaner.github.io/circle-constant/",
        "excerpt": "\n",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Expressing Boolean Logic with Matrices",
        "url": "https://ozaner.github.io/boolean-logic-with-matrices/",
        "excerpt": "At it’s lowest levels, computation is usually formulated in boolean logic which, in turn, makes use of logical connectives like...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Iverson Bracket",
        "url": "https://ozaner.github.io/iverson-bracket/",
        "excerpt": "The Iverson bracket, denoted $[P]$, is a “function” that evaluates to $1$ if the given proposition $P$ is true and...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Arguments",
        "url": "https://ozaner.github.io/arguments/",
        "excerpt": "An argument is a list of statements in some natural language (e.g. English) that are either true or false. The...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Sequential Search",
        "url": "https://ozaner.github.io/sequential-search/",
        "excerpt": "Sequential search, or linear search, is a search algorithm implemented on lists. It is one of the most intuitive (some...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Cartesian Product",
        "url": "https://ozaner.github.io/cartesian-product/",
        "excerpt": "Definition The Cartesian product $\\times$ is an operation on two sets, call them $A$ and $B$, that returns the set...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "On Singer's \"All Animals are Equal\"",
        "url": "https://ozaner.github.io/animals-are-equal-singer/",
        "excerpt": "What follows are my notes on Peter Singer’s “All Animals are Equal”. Each section/response is preceded by the paragraph of...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "On the Chinese Room Argument",
        "url": "https://ozaner.github.io/chinese-room-argument/",
        "excerpt": "John Searle’s Chinese room argument is a staple of popular philosophy and, in particular, the philosophy of artificial intelligence. Laid...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Relations",
        "url": "https://ozaner.github.io/relations/",
        "excerpt": "Relations are mathematical objects used to encode $n$-way relationships between elements of the same or different sets (e.g. there is...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Separable Differential Equations",
        "url": "https://ozaner.github.io/separable-equations/",
        "excerpt": "Definition A first order differential equation is called separable if the derivative of $y$ can be expressed as the product...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Autonomous Differential Equations",
        "url": "https://ozaner.github.io/autonomous-equations/",
        "excerpt": "Definition An ODE is called autonomous if it is independent of it’s independent variable $t$. This is to say an...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Permutations",
        "url": "https://ozaner.github.io/permutations/",
        "excerpt": "Definition A permutation on a set $S$ is a bijective function $\\sigma$ from $S$ to itself: \\[\\sigma:S\\xrightarrow{\\small\\rm Bijective} S\\] This,...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "The Inclusion-Exclusion Principle",
        "url": "https://ozaner.github.io/inclusion-exclusion-principle/",
        "excerpt": "The inclusion-exclusion principle is usually introduced as a way to compute the cardinalities/probabilities of a union of sets/events. However, instead...",
        "teaser":
          
            null
          
      },
    
      
      {
        "title": "Combinations & Binomial Coefficients",
        "url": "https://ozaner.github.io/binomial-coefficient/",
        "excerpt": "Combinations A $k$-combination of a set $S$ is a set $A$ such that: \\[A\\subseteq S,\\,\\,\\,|A|=k\\] As we can see, combinations...",
        "teaser":
          
            null
          
      }
    
  ]

$(document).ready(function() {
  $('input#search').on('keyup', function () {
    var resultdiv = $('#results');
    var query = $(this).val().toLowerCase().replace(":", "");
    var result =
      idx.query(function (q) {
        query.split(lunr.tokenizer.separator).forEach(function (term) {
          q.term(term, {  boost: 100 })
          if(query.lastIndexOf(" ") != query.length-1){
            q.term(term, {  usePipeline: false, wildcard: lunr.Query.wildcard.TRAILING, boost: 10 })
          }
          if (term != ""){
            q.term(term, {  usePipeline: false, editDistance: 1, boost: 1 })
          }
        })
      });
    resultdiv.empty();
    resultdiv.prepend('<p class="results__found">'+result.length+' Result(s) found</p>');
    for (var item in result) {
      var ref = result[item].ref;
      if(store[ref].teaser){
        var searchitem =
          '<div class="list__item">'+
            '<article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">'+
              '<h2 class="archive__item-title" itemprop="headline">'+
                '<a href="'+store[ref].url+'" rel="permalink">'+store[ref].title+'</a>'+
              '</h2>'+
              '<div class="archive__item-teaser">'+
                '<img src="'+store[ref].teaser+'" alt="">'+
              '</div>'+
              '<p class="archive__item-excerpt" itemprop="description">'+store[ref].excerpt+'</p>'+
            '</article>'+
          '</div>';
      }
      else{
    	  var searchitem =
          '<div class="list__item">'+
            '<article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">'+
              '<h2 class="archive__item-title" itemprop="headline">'+
                '<a href="'+store[ref].url+'" rel="permalink">'+store[ref].title+'</a>'+
              '</h2>'+
              '<p class="archive__item-excerpt" itemprop="description">'+store[ref].excerpt+'</p>'+
            '</article>'+
          '</div>';
      }
      resultdiv.append(searchitem);
    }
  });
});
