import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { PokemonService } from '../../../services/pokemon/pokemon.service';
import { PokemonsPage } from './pokemons.page';

describe('PokemonsPage', () => {
  let component: PokemonsPage;
  let fixture: ComponentFixture<PokemonsPage>;
  let pokemonServiceSpy: jasmine.SpyObj<PokemonService>;

  beforeEach(async () => {
    pokemonServiceSpy = jasmine.createSpyObj<PokemonService>('PokemonService', [
      'getAll',
    ]);

    pokemonServiceSpy.getAll.and.returnValue(
      of([
        {
          id: 1,
          image: 'bulbasaur.png',
          name: 'bulbasaur',
        },
      ])
    );

    await TestBed.configureTestingModule({
      imports: [PokemonsPage],
      providers: [
        provideRouter([]),
        { provide: PokemonService, useValue: pokemonServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonsPage);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should load pokemons on init', () => {
    fixture.detectChanges();

    expect(pokemonServiceSpy.getAll).toHaveBeenCalled();
    expect(component.isLoading).toBeFalse();
    expect(component.errorMessage).toBe('');
    expect(component.pokemons.length).toBe(1);
  });

  it('should show an error when the request fails', () => {
    pokemonServiceSpy.getAll.and.returnValue(
      throwError(() => new Error('request failed'))
    );

    fixture.detectChanges();

    expect(component.isLoading).toBeFalse();
    expect(component.pokemons).toEqual([]);
    expect(component.errorMessage).toContain('No pudimos cargar');
  });
});
