import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Renderer2, ViewChild } from '@angular/core';


@Component({
  selector: 'app-row-moveis',
  imports: [CommonModule],
  templateUrl: './row-moveis.html',
  styleUrl: './row-moveis.css',
})
export class RowMoveis implements AfterViewInit{

  urlLocal: String = "http://localhost:3000";

  dadosFilmes: any;
  dadosSeries: any;

 
  @ViewChild("ContainerFilmes") ContainerFilmes!:  ElementRef<HTMLDivElement>;
  @ViewChild("ContainerSeries") ContainerSeries!:  ElementRef<HTMLDivElement>;

  
  constructor(private renderer: Renderer2) {}


  ngAfterViewInit() {
    this.Infos();
 

  }

  
  async Infos(){
    const responseFilmes = await fetch(`${this.urlLocal}/FilmesNovo`)

    const responseSeries = await fetch(`${this.urlLocal}/SeriesEmExib`)

    this.dadosFilmes = await responseFilmes.json();

    this.dadosSeries = await responseSeries.json();

    for(let i: number = 0; i < this.dadosFilmes.length; i++){
      this.CriaCardFilmes(this.dadosFilmes[i].titulo, this.dadosFilmes[i].capa, this.dadosFilmes[i].filmeid, ` http://localhost:4200/filme?id=${this.dadosFilmes[i].filmeid}`)
     
    }
    for(let i: number = 0; i < this.dadosSeries.length; i++){
      this.CriarSeries(this.dadosSeries[i].titulo, this.dadosSeries[i].capa, this.dadosSeries[i].SeriesId, ` http://localhost:4200/serie?id=${this.dadosSeries[i].SeriesId}`)
      
    }
  }

 
  CriarSeries(Nome: any, capa: any,Serieid: any, linkFilme: any) {
    //criaçao da dom com element no angular 
    const card = this.renderer.createElement('div');       
    const Txto = this.renderer.createElement('div');
    const img = this.renderer.createElement('img');
    const link = this.renderer.createElement('a');
    
    //adiciona uma classe no criado
    this.renderer.addClass(img, "img")
    this.renderer.addClass(card, 'Cards');   
    this.renderer.addClass(Txto, 'Tcads');

    this.renderer.setAttribute(img, "src", capa)
    this.renderer.setAttribute(link, "href", linkFilme )
    
    const text = this.renderer.createText(Nome);
   
    this.renderer.appendChild(Txto, text)

    this.renderer.appendChild(link, img);
    this.renderer.appendChild(card, Txto);
    this.renderer.appendChild(card, link);
  

    this.renderer.appendChild(this.ContainerSeries.nativeElement, card);
  }


   CriaCardFilmes(Nome: any, capa: any,filmeid: any, linkFilme: any) {
    //criaçao da dom com element no angular 
    const card = this.renderer.createElement('div');       
    const Txto = this.renderer.createElement('div');
    const img = this.renderer.createElement('img');
    const link = this.renderer.createElement('a');
    
    //adiciona uma classe no criado
    this.renderer.addClass(img, "img")
    this.renderer.addClass(card, 'Cards');   
    this.renderer.addClass(Txto, 'Tcads');

    this.renderer.setAttribute(img, "src", capa)
    this.renderer.setAttribute(link, "href", linkFilme )
    
    const text = this.renderer.createText(Nome);
   
    this.renderer.appendChild(Txto, text)

    this.renderer.appendChild(link, img);
    this.renderer.appendChild(card, Txto);
    this.renderer.appendChild(card, link);
  

    this.renderer.appendChild(this.ContainerFilmes.nativeElement, card);
  }

  
  
  

    

   
  



}
